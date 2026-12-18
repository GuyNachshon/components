import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  root: 'gallery',
  plugins: [react()],
  resolve: { alias: { '@guynachshon/components': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { outDir: '../gallery-dist', emptyOutDir: true },
});
