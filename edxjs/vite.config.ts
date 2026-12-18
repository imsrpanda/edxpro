import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Relative asset paths for deployment on js.edxpro.in
  plugins: [react()],
  server: {
    port: 3004,
    open: false,
  },
});
