import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 开发服务器不会把 /apps/x/ 指到 public/apps/x/index.html（正式部署的静态托管会）
const appsIndex = {
  name: 'apps-index',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      req.url = req.url.replace(/^(\/apps\/[\w-]+\/)(\?|$)/, '$1index.html$2');
      next();
    });
  },
};

// 换了域名就改这里或设置 SITE_URL（用于分享预览、sitemap、RSS）
export default defineConfig({
  site: process.env.SITE_URL || 'https://liu431.github.io',
  integrations: [sitemap()],
  vite: { plugins: [appsIndex] },
});
