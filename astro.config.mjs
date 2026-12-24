import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://farzad-vaziri.github.io',
  base: '/art-deal/',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
});
