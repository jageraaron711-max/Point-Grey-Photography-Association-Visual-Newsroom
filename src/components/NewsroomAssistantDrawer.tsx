import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ExternalLink,
  Globe,
  Loader2,
  MapPin,
  MessageSquare,
  Mic,
  Send,
  Square,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import type { ChatTurn, GroundingMode, GroundingSource } from '../utils/assistantHelpers';
import { useLocale } from '../i18n/LocaleContext';

interface AssistantMessage extends ChatTurn {
  id: string;
  sources?: GroundingSource[];
  mode?: GroundingMode;
  error?: boolean;
}

interface NewsroomAssistantDrawerProps {
  isOpen: boolean;
  initialPrompt?: { text: string; mode: GroundingMode; nonce: number } | null;
  onClose: () => void;
}

function blobToBase64(blob: Blob, errorMessage: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(new Error(errorMessage));
    reader.readAsDataURL(blob);
  });
}

export function NewsroomAssistantDrawer({
  isOpen,
  initialPrompt,
  onClose,
}: NewsroomAssistantDrawerProps) {
  const { t } = useLocale();
  const [mode, setMode] = useState<GroundingMode>('search');
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);

  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(
    null,
  );

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastNonceRef = useRef<number>(-1);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && mode === 'maps' && !userLocation && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        },
        () => {
          // Silently fall back to Vancouver default coordinates on server
        },
        { timeout: 4000 },
      );
    }
  }, [isOpen, mode, userLocation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const sendMessage = useCallback(
    async (textToSend: string, overrideMode?: GroundingMode) => {
      const cleaned = textToSend.trim();
      if (!cleaned || isSending) return;

      const activeMode = overrideMode ?? mode;
      const userMsg: AssistantMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: cleaned,
        mode: activeMode,
      };

      const nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setInputValue('');
      setVoiceError(null);
      setIsSending(true);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
            groundingMode: activeMode,
            userLocation: activeMode === 'maps' ? userLocation : undefined,
          }),
        });

        const payload = await response.json();
        if (!response.ok) {
          throw new Error(payload?.error || t.assistantReachError);
        }

        const replyMsg: AssistantMessage = {
          id: `m-${Date.now()}`,
          role: 'model',
          text: String(payload.text ?? ''),
          sources: Array.isArray(payload.sources) ? payload.sources : [],
          mode: activeMode,
        };
        setMessages((prev) => [...prev, replyMsg]);
      } catch (err) {
        const errMessage = err instanceof Error ? err.message : t.assistantGenericError;
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'model',
            text: errMessage,
            error: true,
            mode: activeMode,
          },
        ]);
      } finally {
        setIsSending(false);
      }
    },
    [isSending, messages, mode, t.assistantGenericError, t.assistantReachError, userLocation],
  );

  // Handle prefilled prompt triggered from external surfaces (e.g., Google Map InfoWindow)
  useEffect(() => {
    if (isOpen && initialPrompt && initialPrompt.nonce !== lastNonceRef.current) {
      lastNonceRef.current = initialPrompt.nonce;
      setMode(initialPrompt.mode);
      setInputValue(initialPrompt.text);
    }
  }, [isOpen, initialPrompt]);

  const stopTracks = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      stopTracks();
    };
  }, []);

  const handleToggleRecording = async () => {
    setVoiceError(null);

    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setVoiceError(t.micUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredMime = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : '';

      const recorder = preferredMime
        ? new MediaRecorder(stream, { mimeType: preferredMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stopTracks();
        const mimeType = recorder.mimeType || preferredMime || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        audioChunksRef.current = [];

        if (audioBlob.size < 256) {
          setVoiceError(t.recordingTooShort);
          return;
        }

        setIsTranscribing(true);
        try {
          const audioBase64 = await blobToBase64(audioBlob, t.audioReadError);
          const response = await fetch('/api/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ audioBase64, mimeType }),
          });
          const payload = await response.json();
          if (!response.ok) {
            throw new Error(payload?.error || t.transcribeFailed);
          }
          const transcript = String(payload.transcript ?? '').trim();
          if (transcript) {
            setInputValue((prev) => (prev.trim() ? `${prev.trim()} ${transcript}` : transcript));
          } else {
            setVoiceError(t.noSpeechDetected);
          }
        } catch (err) {
          setVoiceError(err instanceof Error ? err.message : t.transcribeFailed);
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsRecording(true);
    } catch {
      stopTracks();
      setVoiceError(t.micDenied);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(inputValue);
  };

  if (!isOpen) return null;

  const modeOptions: { id: GroundingMode; label: string; description: string }[] = [
    { id: 'search', label: t.modeSearchLabel, description: t.modeSearchDesc },
    { id: 'maps', label: t.modeMapsLabel, description: t.modeMapsDesc },
    { id: 'fast', label: t.modeFastLabel, description: t.modeFastDesc },
  ];

  const activeModeMeta = modeOptions.find((item) => item.id === mode) ?? modeOptions[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsroom-assistant-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-[480px] flex-col border-l border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="h-4 w-4 text-[var(--accent-blue)]" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h2
                id="newsroom-assistant-title"
                className="font-serif text-lg font-bold leading-none text-[var(--text-primary)]"
              >
                {t.assistantTitle}
              </h2>
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                {t.assistantSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                aria-label={t.clearConversationAria}
                title={t.clearConversationAria}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] cursor-pointer"
              >
                <Trash2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeAssistantAria}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-blue)] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Grounding Mode Selector */}
        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3">
          <div role="tablist" aria-label={t.groundingModeAria} className="grid grid-cols-3 border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-0.5">
            {modeOptions.map((option) => {
              const selected = mode === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMode(option.id)}
                  className={`inline-flex items-center justify-center gap-1.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent-button-bg)] text-[var(--accent-button-text)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--accent-blue)]'
                  }`}
                >
                  {option.id === 'search' ? (
                    <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                  ) : option.id === 'maps' ? (
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  ) : (
                    <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
                  )}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-[var(--text-muted)]">{activeModeMeta.description}</p>
        </div>

        {/* Conversation Feed */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.length === 0 ? (
            <div className="space-y-4 pt-2">
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {t.assistantWelcome}
              </p>

              <div className="space-y-2">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  {t.suggestedPrompts}
                </p>
                {t.starterPrompts[mode].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="block w-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-left text-xs leading-relaxed text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'ml-8 border border-[var(--accent-blue)] bg-[var(--accent-button-bg)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--accent-button-text)]'
                    : `mr-4 border px-3.5 py-3 text-sm leading-relaxed ${
                        msg.error
                          ? 'border-red-300 bg-red-50/70 text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                      }`
                }
              >
                <div className="whitespace-pre-wrap break-words">{msg.text}</div>

                {/* Grounding Sources (Google Search URLs & Google Maps Place Links) */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 border-t border-[var(--border-hairline)] pt-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
                      {msg.sources.some((s) => s.kind === 'maps')
                        ? t.mapsSourcesHeading
                        : t.searchSourcesHeading}
                    </p>
                    <ul className="mt-1.5 space-y-1.5">
                      {msg.sources.map((source) => (
                        <li key={`${source.kind}-${source.uri}`} className="text-xs">
                          <a
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[var(--accent-blue)] hover:underline"
                          >
                            {source.kind === 'maps' ? (
                              <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                            ) : (
                              <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                            <span>{source.title}</span>
                            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                          </a>
                          {source.reviewSnippets && source.reviewSnippets.length > 0 && (
                            <p className="mt-0.5 pl-4 text-[11px] italic text-[var(--text-muted)]">
                              “{source.reviewSnippets[0]}”
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}

          {isSending && (
            <div className="mr-8 flex items-center gap-2 border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent-blue)]" aria-hidden="true" />
              <span>{t.consultingDesk}</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Composer + Microphone Voice Transcription Bar */}
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
          {voiceError && (
            <p role="alert" className="mb-2 text-xs text-red-600 dark:text-red-400">
              {voiceError}
            </p>
          )}
          {(isRecording || isTranscribing) && (
            <p className="mb-2 text-xs font-medium text-[var(--accent-blue)]">
              {isRecording ? t.recordingStatus : t.transcribingStatus}
            </p>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleToggleRecording()}
              disabled={isTranscribing || isSending}
              aria-label={isRecording ? t.stopVoiceAria : t.startVoiceAria}
              title={isRecording ? t.stopVoiceTitle : t.startVoiceTitle}
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border transition-colors cursor-pointer disabled:opacity-50 ${
                isRecording
                  ? 'border-red-600 bg-red-600 text-white'
                  : 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]'
              }`}
            >
              {isTranscribing ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : isRecording ? (
                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <label htmlFor="newsroom-chat-input" className="sr-only">
              {t.askDeskInputSr}
            </label>
            <input
              id="newsroom-chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                mode === 'maps'
                  ? t.placeholderMaps
                  : mode === 'search'
                    ? t.placeholderSearch
                    : t.placeholderFast
              }
              className="h-10 min-w-0 flex-1 border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-blue)] focus:outline-none"
            />

            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              aria-label={t.sendAria}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[2px] bg-[var(--accent-button-bg)] px-3.5 text-xs font-semibold text-[var(--accent-button-text)] transition-colors hover:bg-[var(--accent-button-hover)] disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.sendLabel}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
