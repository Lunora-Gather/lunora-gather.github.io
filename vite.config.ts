import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Run the catalog checks when starting Vite, including production builds.
import './src/data/games';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    port: 3000
  }
});
