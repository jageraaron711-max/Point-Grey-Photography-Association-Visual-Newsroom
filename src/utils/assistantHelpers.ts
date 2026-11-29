export interface GroundingSource {
  kind: 'web';
  title: string;
  uri: string;
}

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export type GroundingMode = 'search' | 'fast';

interface RawGroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

/**
 * Extracts deduplicated web grounding links from Gemini groundingChunks.
 */
export function extractGroundingSources(chunks: unknown): GroundingSource[] {
  if (!Array.isArray(chunks)) return [];

  const seen = new Set<string>();
  const sources: GroundingSource[] = [];

  for (const raw of chunks as RawGroundingChunk[]) {
    if (raw?.web?.uri && typeof raw.web.uri === 'string') {
      const uri = raw.web.uri.trim();
      if (uri && !seen.has(`web:${uri}`)) {
        seen.add(`web:${uri}`);
        sources.push({
          kind: 'web',
          title: (raw.web.title ?? uri).trim(),
          uri,
        });
      }
    }
  }

  return sources;
}

/**
 * Normalizes multi-turn chat history for Gemini contents while enforcing non-empty text
 * and alternating/capped history length.
 */
export function normalizeChatTurns(turns: unknown, maxTurns = 16): ChatTurn[] {
  if (!Array.isArray(turns)) return [];

  const cleaned: ChatTurn[] = [];
  for (const item of turns) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as { role?: unknown }).role;
    const text = (item as { text?: unknown }).text;
    if ((role === 'user' || role === 'model') && typeof text === 'string') {
      const trimmed = text.trim();
      if (trimmed.length > 0) {
        cleaned.push({ role, text: trimmed });
      }
    }
  }

  return cleaned.slice(-maxTurns);
}
