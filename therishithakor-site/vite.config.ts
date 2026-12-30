import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const configDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * Keeps root index.html runnable directly via static Live Server (e.g. port 5500)
 * while still supporting Vite dev (`npm run dev`) and preview (`npm run preview`).
 */
function liveServerSyncPlugin(): Plugin {
  return {
    name: 'live-server-sync',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
    closeBundle() {
      const rootDir = process.cwd();
      const distDir = path.join(rootDir, 'dist');
      const assetsDir = path.join(distDir, 'assets');
      if (!fs.existsSync(assetsDir)) return;

      const assetFiles = fs.readdirSync(assetsDir);
      let jsFile = '';
      let cssFile = '';

      for (const file of assetFiles) {
        const fullPath = path.join(assetsDir, file);
        if (file.endsWith('.js')) {
          jsFile = file;
          const content = fs.readFileSync(fullPath, 'utf8');
          const patched = content.replaceAll('"/assets/', '"./assets/');
          if (patched !== content) {
            fs.writeFileSync(fullPath, patched, 'utf8');
          }
        } else if (file.endsWith('.css')) {
          cssFile = file;
          const content = fs.readFileSync(fullPath, 'utf8');
          const patched = content.replaceAll('url(/fonts/', 'url(../fonts/');
          if (patched !== content) {
            fs.writeFileSync(fullPath, patched, 'utf8');
          }
        }
      }

      // Normalize dist/app.html -> dist/index.html for `vite preview` and static dist hosting
      const distAppHtml = path.join(distDir, 'app.html');
      const distIndexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(distAppHtml)) {
        const html = fs.readFileSync(distAppHtml, 'utf8');
        fs.writeFileSync(distIndexHtml, html, 'utf8');
        fs.rmSync(distAppHtml);
      }

      // Ensure root favicon.svg exists beside root index.html for static Live Server
      const pubFav = path.join(rootDir, 'public', 'favicon.svg');
      const rootFav = path.join(rootDir, 'favicon.svg');
      if (fs.existsSync(pubFav)) {
        fs.copyFileSync(pubFav, rootFav);
      }

      // Update root index.html so opening index.html on Live Server runs the built app cleanly
      if (jsFile && cssFile) {
        const rootHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#E8E4E0" />
    <link rel="icon" type="image/svg+xml" href="./favicon.svg" />
    <title>Madi Reddy Sannith Reddy — Engineering Student Portfolio</title>
    <meta
      name="description"
      content="Portfolio of Madi Reddy Sannith Reddy — Computer Science undergraduate at SR University, Warangal. Python Developer, Full Stack Developer, Problem Solving, Communication Skills and Team Management."
    />
    <script>
      try {
        if (localStorage.getItem('rishi-mode') === 'dark') {
          document.documentElement.dataset.mode = 'dark';
          var tc = document.querySelector('meta[name=theme-color]');
          if (tc) tc.setAttribute('content', '#1A1818');
        }
      } catch (e) {}
    </script>
    <link rel="stylesheet" crossorigin href="./dist/assets/${cssFile}" />
    <script type="module" crossorigin src="./dist/assets/${jsFile}"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`;
        fs.writeFileSync(path.join(rootDir, 'index.html'), rootHtml, 'utf8');
      }
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), liveServerSyncPlugin()],
  build: {
    rollupOptions: {
      input: path.resolve(configDir, 'app.html'),
    },
  },
  server: {
    port: 5174,
    strictPort: true,
    host: '127.0.0.1',
  },
  preview: {
    port: 5174,
    host: '127.0.0.1',
  },
});
