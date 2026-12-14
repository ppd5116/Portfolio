import { defineConfig } from 'astro/config';

// format: 'file' builds research.html, projects.html and so on, so the
// relative links work both on Vercel (with cleanUrls) and in a local preview.
export default defineConfig({
  site: 'https://pallavidas-portfolio.vercel.app',
  build: { format: 'file', inlineStylesheets: 'always' },
});
