// @ts-check
import { defineConfig } from 'astro/config';

// malachicollins.org: a static site, built by GitHub Actions and served by GitHub Pages.
export default defineConfig({
  site: 'https://malachicollins.org',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Old addresses that were sent out in applications and emails.
  redirects: {
    '/portfolio': '/',
  },
});
