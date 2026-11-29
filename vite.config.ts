import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is set by the GitHub Pages workflow ("/Kaku-s-Studio/"). Locally, and on Netlify/Vercel, the site lives at "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
});
