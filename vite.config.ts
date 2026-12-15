import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base ensures assets resolve on both GitHub Pages subpaths and custom domains.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
