import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://jaybirdslancaster.example',
  compressHTML: true,
  vite: { plugins: [tailwindcss()] },
});
