import { defineConfig } from 'vite';
// Q6 is built into ../q6 (committed, served by GitHub Pages as plain static files).
// base './' keeps every asset URL relative, so it works under /Game49/q6/ and when opened from a folder.
export default defineConfig({
  base: './',
  build: {
    outDir: '../q6', emptyOutDir: true, target: 'es2020', assetsInlineLimit: 0, chunkSizeWarningLimit: 1800,
    rollupOptions: { output: { manualChunks: { phaser: ['phaser'] } } }
  },
  server: { host: true, port: 5174 }
});
