import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  extractGroundingSources,
  normalizeChatTurns,
  type GroundingMode,
} from './src/utils/assistantHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Neutral Vancouver regional center for Maps grounding when browser geolocation isn't provided
const VANCOUVER_DEFAULT_COORDS = {
  latitude: 49.2606,
  longitude: -123.165,
};

const NEWSROOM_SYSTEM_INSTRUCTION = `You are the PG Visual Newsroom Desk Assistant for the Point Grey Secondary School Photography Club in Vancouver, BC.
You help student photographers, athletes, and readers with:
- Vancouver sports schedules, match recaps, and photography coverage tips (School Sports & Pro Sports)
- Vancouver cityscape shoot locations, golden hour timing, and local venues
- Print zine, STORMFRAME poster folio, and camera/exposure advice inspired by Mediastorm (影视飓风) and Tim Pan's ethos of 无限进步 (Infinite Progress).
Keep responses clear, factual, concise, and written in clean editorial prose. When using Search or Maps grounding, rely directly on the verified tool results.`;

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const rawMessages = req.body?.messages;
      const rawMode = req.body?.groundingMode;
      const userLocation = req.body?.userLocation;

      const mode: GroundingMode =
        rawMode === 'maps' || rawMode === 'fast' || rawMode === 'search'
          ? rawMode
          : 'search';

      const turns = normalizeChatTurns(rawMessages);
      if (turns.length === 0) {
        res.status(400).json({ error: 'Please provide a message to send to the Newsroom Desk.' });
        return;
      }

      const ai = getGenAIClient();
      const contents = turns.map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text }],
      }));

      let model = 'gemini-4-hydrogen';
      const config: Record<string, unknown> = {
        systemInstruction: NEWSROOM_SYSTEM_INSTRUCTION,
      };

      if (mode === 'search') {
        model = 'gemini-4-hydrogen';
        config.tools = [{ googleSearch: {} }];
      } else if (mode === 'maps') {
        model = 'gemini-4-hydrogen';
        const lat =
          typeof userLocation?.latitude === 'number' && Number.isFinite(userLocation.latitude)
            ? userLocation.latitude
            : VANCOUVER_DEFAULT_COORDS.latitude;
        const lng =
          typeof userLocation?.longitude === 'number' && Number.isFinite(userLocation.longitude)
            ? userLocation.longitude
            : VANCOUVER_DEFAULT_COORDS.longitude;

        config.tools = [{ googleMaps: {} }];
        config.toolConfig = {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng,
            },
          },
        };
      } else {
        model = 'gemini-3.1-flash-lite';
      }

      const response = await ai.models.generateContent({
        model,
        contents,
        config,
      });

      const text = (response.text ?? '').trim();
      const rawChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const sources = extractGroundingSources(rawChunks);

      res.json({
        text: text || 'No response text was returned. Please try rephrasing your question.',
        sources,
        mode,
        model,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to reach Gemini Newsroom Desk.';
      console.error('[/api/chat] error:', err);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/transcribe', async (req, res) => {
    try {
      const audioBase64 = req.body?.audioBase64;
      const mimeType = req.body?.mimeType;

      if (typeof audioBase64 !== 'string' || audioBase64.trim().length < 16) {
        res.status(400).json({ error: 'Recorded audio payload is empty or invalid.' });
        return;
      }

      const safeMime =
        typeof mimeType === 'string' && mimeType.startsWith('audio/')
          ? mimeType.split(';')[0].trim()
          : 'audio/webm';

      const ai = getGenAIClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: safeMime,
                data: audioBase64,
              },
            },
            {
              text: 'Transcribe this audio accurately. Return only the spoken words without extra commentary.',
            },
          ],
        },
      });

      const transcript = (response.text ?? '').trim();
      res.json({ transcript });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Audio transcription failed.';
      console.error('[/api/transcribe] error:', err);
      res.status(500).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PG Visual Newsroom server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
