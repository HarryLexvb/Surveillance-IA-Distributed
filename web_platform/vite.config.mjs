import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Solo loopback, tanto en desarrollo como en la vista previa.
const local = { host: '127.0.0.1', port: 3000, strictPort: true };

export default defineConfig({
  plugins: [react()],
  server: local,
  preview: local,
  build: { outDir: 'build' },
  test: { environment: 'jsdom', include: ['src/**/*.test.jsx'] },
});
