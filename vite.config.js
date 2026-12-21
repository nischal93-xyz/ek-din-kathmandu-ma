import { defineConfig } from 'vite';

// base './' makes the build work from any folder: GitHub Pages sub-paths, Vercel, or a local file server.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    target: 'es2020',
    chunkSizeWarningLimit: 2000,
    assetsInlineLimit: 0,
  },
  server: { port: 5173 },
});
