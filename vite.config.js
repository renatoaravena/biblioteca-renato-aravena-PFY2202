import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig(({ mode }) => ({
  // Rutas relativas para publicar en una subcarpeta (GitHub Pages)
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    // Solo en modo e2e se instrumenta el código para medir la cobertura de Cypress
    mode === 'e2e' &&
      istanbul({ include: 'src/**/*', exclude: ['src/mocks/**'], extension: ['.js', '.jsx'] }),
  ],
  server: {
    port: 5173,
    strictPort: true,
    watch: { ignored: ['**/coverage*/**', '**/.nyc_output/**'] },
  },
  build: { chunkSizeWarningLimit: 900 },
}));
