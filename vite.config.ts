import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        private: fileURLToPath(new URL('./intern-xytva/index.html', import.meta.url)),
      },
    },
  },
  server: {
    port: 5173,
  },
});
