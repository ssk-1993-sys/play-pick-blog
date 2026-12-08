import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cloudflare Pages settings:
// - Build command: npm run build
// - Build output directory: dist
// - Framework preset: Astro
export default defineConfig({
  site: 'https://play-pick-blog.pages.dev',
  integrations: [sitemap()],
});
