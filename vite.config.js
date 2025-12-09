// File: client/vite.config.js (FINAL FIX)

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// TailwindCSS aur Autoprefixer ko import karein (agar yeh pehle se installed hain)
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  plugins: [react()],
  
  // CRITICAL FIX: PostCSS ko hardcode karna
  css: {
    postcss: {
      plugins: [
        // TailwindCSS aur Autoprefixer plugins ko yahan define karein
        tailwindcss(),
        autoprefixer(),
      ],
    },
  },
});