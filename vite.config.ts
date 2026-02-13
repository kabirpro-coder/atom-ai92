import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // SYSTEM KEYS:
    // PRIMARY: The main key used for operations.
    // SECONDARY: Backup key used when Primary hits quota limits.
    // IMPORTANT: Replace the SECONDARY key below with a DIFFERENT valid API key.
    'process.env.API_KEY_PRIMARY': JSON.stringify("AIzaSyB9vQ3ufExr_YIPwfu-YkKUd_-SsJgIDx4"),
    'process.env.API_KEY_SECONDARY': JSON.stringify("AIzaSyB9vQ3ufExr_YIPwfu-YkKUd_-SsJgIDx4") 
  },
  base: './', 
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false
  },
  server: {
    host: true 
  }
});