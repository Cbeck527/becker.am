import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  trailingSlash: 'always',
  integrations: [react()],
  vite: {
    // 98.css uses an old media query that Lightning CSS rejects.
    build: {
      cssMinify: 'esbuild',
    },
    plugins: [tailwindcss()],
  },
});
