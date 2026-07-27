import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/Eng-Youssef-Adel/',
  server: { host: true },
  build: { sourcemap: false }
});
