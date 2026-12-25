import path from 'node:path';
import {fileURLToPath} from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import {prerenderRoutes} from './scripts/prerenderRoutes.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// https://vite.dev/config/
export default defineConfig(({command}) => ({
  plugins: [react({compiler: true}), tailwindcss(), prerenderRoutes()],
  resolve: {
    alias: {
      '@': path.resolve(rootDir, './src'),
    },
  },
  build: {
    minify: 'oxc',
  },
  server: {
    // Show browser errors and warnings in the dev terminal.
    forwardConsole: true,
  },
  // Vite DevTools: bundle and module analysis, on the dev server only.
  // In a build it starts its viewer and keeps the process open.
  devtools: command === 'serve',
}));
