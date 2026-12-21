import { defineConfig } from 'vite';

// The production build is a single classic (non-module) script so dist/index.html also works when
// opened straight from disk (file://), not only from a web server. base './' works on GitHub Pages sub-paths.
function classicScript() {
  return {
    name: 'classic-script',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, '<script defer src="$1"></script>')
          .replace(/<link rel="modulepreload"[^>]*>/g, '');
      },
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [classicScript()],
  build: {
    outDir: 'dist',
    target: 'es2020',
    chunkSizeWarningLimit: 4000,
    assetsInlineLimit: 0,
    modulePreload: false,
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true, entryFileNames: 'assets/game-[hash].js' } },
  },
  server: { port: 5173 },
});
