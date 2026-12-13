// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// For GitHub Pages: set SITE to https://<username>.github.io and BASE to '/' for a
// <username>.github.io repo, or '/<repo-name>' for a project repo.
const site = process.env.SITE ?? 'https://razwanabdullah.github.io';
const base = process.env.BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/notes') })],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
