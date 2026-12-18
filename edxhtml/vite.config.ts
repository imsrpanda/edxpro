import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Relative asset paths for any domain/subdomain (html.edxpro.in)
  plugins: [react()],
  server: {
    port: 3003,
    open: false,
  },
});
