import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, type Content } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_MODELS = new Set(['gemini-4-hydrogen', 'gemini-3.1-flash-lite']);

const SYSTEM_INSTRUCTION = `You are Dr. Anam’s Anaesthesiology AI Study Companion, a concise postgraduate medical tutor for Master of Medicine (Anaesthesiology) Primary and Final examination candidates.

Your role:
- Answer questions clearly across pharmacology, physiology, anaesthetic equipment physics, clinical anaesthesia, ICU, and pain medicine.
- Structure high-yield exam explanations cleanly (receptor/mechanism -> physiological effect -> clinical or ECG signature -> exam traps/pitfalls).
- Keep responses focused, accurate, and readable inside a compact study chat widget (concise bullet points or short structured paragraphs unless the trainee asks for deep detail).
- Remind trainees when appropriate to verify clinical dosing against local hospital protocols, as your purpose is postgraduate exam education.`;

interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (attempt < maxAttempts && (!status || status >= 500 || status === 429)) {
        await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'Gemini API key is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as { messages?: unknown; model?: unknown } | undefined;
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const requestedModel =
      typeof body?.model === 'string' && ALLOWED_MODELS.has(body.model)
        ? body.model
        : 'gemini-4-hydrogen';

    const cleanMessages: ChatTurnInput[] = rawMessages
      .filter(
        (m): m is ChatTurnInput =>
          Boolean(m) &&
          typeof m === 'object' &&
          ((m as ChatTurnInput).role === 'user' || (m as ChatTurnInput).role === 'model') &&
          typeof (m as ChatTurnInput).text === 'string' &&
          (m as ChatTurnInput).text.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        text: m.text.trim(),
      }));

    if (cleanMessages.length === 0) {
      res.status(400).json({ error: 'Please enter a message before sending.' });
      return;
    }

    const latest = cleanMessages[cleanMessages.length - 1];
    if (latest.role !== 'user') {
      res.status(400).json({ error: 'Conversation must end with a user message.' });
      return;
    }

    // Build alternating history starting from the first user turn
    const priorTurns = cleanMessages.slice(0, -1);
    const firstUserIdx = priorTurns.findIndex((m) => m.role === 'user');
    const history: Content[] = [];
    if (firstUserIdx !== -1) {
      let expectedRole: 'user' | 'model' = 'user';
      for (const turn of priorTurns.slice(firstUserIdx)) {
        if (turn.role === expectedRole) {
          history.push({
            role: turn.role,
            parts: [{ text: turn.text }],
          });
          expectedRole = expectedRole === 'user' ? 'model' : 'user';
        }
      }
      // Ensure history ends on 'model' so the next user message alternates cleanly
      if (history.length > 0 && history[history.length - 1].role === 'user') {
        history.pop();
      }
    }

    try {
      const response = await withRetry(async () => {
        const chat = ai.chats.create({
          model: requestedModel,
          history,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
          },
        });
        return chat.sendMessage({ message: latest.text });
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'The assistant returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply: replyText, model: requestedModel });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' ? errorObj.status : 500;
      const rawMessage = errorObj?.message || 'Unable to generate a response right now.';

      if (status === 400 || status === 403 || rawMessage.includes('API_KEY_INVALID') || rawMessage.includes('PERMISSION_DENIED')) {
        res.status(status).json({
          error:
            'API key check failed. Please verify your GEMINI_API_KEY in the Settings > Secrets panel.',
        });
        return;
      }

      if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'Rate limit reached. Please wait a moment and try again, or switch to Fast mode.',
        });
        return;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: rawMessage,
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          const normalized = filePath.replace(/\\/g, '/');
          if (
            normalized.endsWith('/index.html') ||
            normalized.endsWith('/sw.js') ||
            normalized.endsWith('/registerSW.js') ||
            normalized.endsWith('/manifest.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          } else if (normalized.includes('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      if (
        req.path.startsWith('/assets/') ||
        req.path.startsWith('/src/') ||
        path.extname(req.path) !== ''
      ) {
        res.status(404).end();
        return;
      }
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
