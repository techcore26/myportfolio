// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://<your-username>.github.io/<repo-name>/',
  base: '/<repo-name>/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()]
  }
});
