import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zaedno.csop-varna.bg',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
