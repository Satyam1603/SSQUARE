/*
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
});
*/


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/ssquare/'
  server: {
    port: 3000,
    open: true,
    host: '0.0.0.0',
    allowedHosts: [
      '.trycloudflare.com'
    ]
  }
});
