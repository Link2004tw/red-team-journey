import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://linktw626.github.io/',
  base: '/red-team-journey/',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  image: {
    domains: [],
  },
  trailingSlash: 'never',
  compressHTML: true,
});
