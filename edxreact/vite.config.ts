import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './', // Ensures relative asset paths so it works seamlessly on any domain, subdomain, or subfolder
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
  },
});
