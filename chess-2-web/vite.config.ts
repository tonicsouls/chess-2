import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  define: {
    __STANDALONE_HTML__: 'false',
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  worker: {
    format: 'es',
  },
});
