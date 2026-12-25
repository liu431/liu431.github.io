# 项目约定
- 双语站点：文章在 `src/content/posts/{en,zh}/<slug>.md`，两种语言同名。写好一种后翻译另一种，翻译版加 `translated: true`。
- 要求中国大陆可访问：不用 Google Fonts、外部 CDN 或外链图片，资源全部放在 `public/`。
- 网站公开，不要放电话号码、住址或简历 PDF。
- 改完运行 `npm run build` 检查。
