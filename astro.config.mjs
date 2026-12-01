// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],

  // Self-hosted fonts: hashed URLs, <link rel="preload"> and metric-matched fallbacks.
  // display "block" (the browser default the old site relied on) avoids flashing the
  // fallback font on every page navigation once the font is cached.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Raleway',
      cssVariable: '--font-raleway',
      display: 'block',
      fallbacks: ['sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/Raleway-Light.woff2'], weight: 300, style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      display: 'block',
      fallbacks: ['serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/PlayfairDisplay-Regular.woff2'], weight: 400, style: 'normal' }],
      },
    },
  ],

  // Same code theme family as the old site (highlight.js monokai-sublime)
  markdown: {
    shikiConfig: { theme: 'monokai' },
  },

  vite: {
    plugins: [tailwindcss()]
  }
});
