import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Relative asset paths for any domain/subfolder/subdomain
  plugins: [react()],
  server: {
    port: 3002,
    open: false,
  },
});
