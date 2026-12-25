import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/* GitHub Pages serves this repository from /kafal-house-demo/, so every asset
   URL the build writes has to start with that folder. assetsDir '' keeps the
   hashed files at the site root next to index.html, the way the portfolio does. */
export default defineConfig({
  plugins: [react()],
  base: '/kafal-house-demo/',
  build: {
    target: 'es2019',
    assetsInlineLimit: 2048,
    assetsDir: 'assets',
    cssCodeSplit: false,
  },
});
