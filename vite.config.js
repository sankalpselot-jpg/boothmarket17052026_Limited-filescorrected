import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react(), // No special config needed - .jsx files work natively
  ],
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'build',
    emptyOutDir: true,
    sourcemap: false,
  },
});
