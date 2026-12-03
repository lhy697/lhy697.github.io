import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: process.env.SITE_URL || 'https://harry-liu-systems.harrylhy.chatgpt.site',
  base: process.env.SITE_BASE || '/',
  integrations: [sitemap({ filter: (page) => !new URL(page).pathname.endsWith('/search/') })],
  markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }), shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
});
