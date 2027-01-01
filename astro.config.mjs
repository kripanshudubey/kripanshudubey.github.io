
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kripanshudubey.github.io',
  vite: {
    plugins: [tailwindcss()]
  }
});
