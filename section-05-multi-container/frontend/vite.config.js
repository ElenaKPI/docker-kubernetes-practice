import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // сервер розробки має бути доступний ззовні контейнера
    port: 3000,
    watch: { usePolling: true }, // відстеження змін у bind mount
  },
  build: { outDir: 'build' },
});
