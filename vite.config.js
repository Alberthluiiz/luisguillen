import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuración mínima: Vite ya optimiza, divide y versiona los archivos al compilar.
export default defineConfig({
  plugins: [react()],
});
