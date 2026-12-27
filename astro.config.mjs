// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages 项目站点：https://ailerie.github.io/EQF/（仓库 ailerie/EQF）。
  // 根路径 https://ailerie.github.io/ 属于另一个仓库，本站所有页面与资源都发布在 /EQF/ 下。
  // 修改部署位置时同步更新 src/config.ts 的 SITE.url 与 public/robots.txt。
  site: 'https://ailerie.github.io',
  base: '/EQF/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // 404 页面不需要进入 sitemap。
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
