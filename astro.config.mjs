import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import videos from './src/data/videos.json' with { type: 'json' };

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

// 视频页早先用 YouTube ID 做网址，保留跳转，分享出去的旧链接不失效
const videoRedirects = Object.fromEntries(
  videos.flatMap((v) => ['', '/zh'].map((p) => [`${p}/videos/${v.id}`, `${p}/videos/${v.slug}/`])),
);

// “关于我”已并入首页，旧链接跳过去
const aboutRedirects = { '/about': '/', '/zh/about': '/zh/' };

// 换了域名就改这里或设置 SITE_URL（用于分享预览、sitemap、RSS）
export default defineConfig({
  site: process.env.SITE_URL || 'https://liu431.github.io',
  redirects: { ...videoRedirects, ...aboutRedirects },
  integrations: [sitemap()],
  vite: { plugins: [appsIndex] },
});
