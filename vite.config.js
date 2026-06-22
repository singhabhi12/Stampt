import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dotenv from 'dotenv';

dotenv.config();

function stamptApiPlugin() {
  return {
    name: 'stampt-api',
    configureServer(server) {
      server.middlewares.use('/api/generate', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        let body = '';
        for await (const chunk of req) body += chunk;

        try {
          const { stage, image, inkFamily, themeId, labels } = JSON.parse(body);

          if (!image) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'No image provided' }));
            return;
          }

          const base64 = image.replace(/^data:image\/\w+;base64,/, '');

          const { generateImage } = await import('./server/generate.js');
          const resultUrl = await generateImage(stage, base64, {
            inkFamily,
            themeId,
            labels,
          });

          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ imageUrl: resultUrl }));
        } catch (err) {
          console.error('[stampt-api]', err);
          res.statusCode = err.message?.includes('OPENAI_API_KEY') ? 503 : 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            error: err.message || 'Generation failed',
            code: err.code || 'UNKNOWN',
          }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), stamptApiPlugin()],
  server: { port: 5173, open: true },
});
