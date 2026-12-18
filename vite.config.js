import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RESUME_FILE_PATH = path.resolve(__dirname, 'public', 'resume.png');
const MAX_PAYLOAD_BYTES = 12 * 1024 * 1024;

function saveResumeDevPlugin() {
  return {
    name: 'save-resume-dev-endpoint',
    configureServer(server) {
      server.middlewares.use('/api/save-resume', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        const chunks = [];
        let totalBytes = 0;

        req.on('data', (chunk) => {
          totalBytes += chunk.length;
          if (totalBytes > MAX_PAYLOAD_BYTES) {
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: 'Image too large.' }));
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        req.on('end', () => {
          if (res.writableEnded) return;
          try {
            const raw = Buffer.concat(chunks).toString('utf8');
            const parsed = JSON.parse(raw);
            const dataUrl = typeof parsed?.dataUrl === 'string' ? parsed.dataUrl : '';
            const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);

            if (!match) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: false, error: 'Invalid PNG data URL.' }));
              return;
            }

            fs.mkdirSync(path.dirname(RESUME_FILE_PATH), { recursive: true });
            fs.writeFileSync(RESUME_FILE_PATH, Buffer.from(match[1], 'base64'));

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: false, error: err?.message || 'Save failed.' }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), saveResumeDevPlugin()],
  build: {
    chunkSizeWarningLimit: 650,
  },
});
