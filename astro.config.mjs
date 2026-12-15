import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://johanneshomeier.com',
  integrations: [react()],
  // The default `static` output prerenders every page; only routes that opt
  // out with `export const prerender = false` (the /api/contact endpoint) run
  // server-side as Vercel serverless functions.
  adapter: vercel(),
  // Astro 7 defaults to 'jsx', which drops the line breaks between text and
  // inline links ("the<a>home page</a>"). `true` is the lossless mode Astro 4
  // used, so pages render exactly as before.
  compressHTML: true,
});
