# Li Liu 个人网站

中英双语静态网站（[Astro](https://astro.build)）。英文是默认语言，网址不带前缀（如 `/content/`）；中文在 `/zh/...`。两套链接，可以分别分享。

## 本地运行
    npm install
    npm run dev        # http://localhost:4321

## 发布新文章
1. `npm run new -- my-post-slug`，生成中英两个 Markdown 文件
2. 写好一种语言，另一种可以让 Claude Code 翻译
3. 图片放 `public/images/posts/`（不要外链，国内可能打不开）
4. 删掉 `draft: true`

只写一种语言也可以：另一种语言的页面会显示原文并提示。

`keywords`：搜索用的主题词，中英文都写几个。相关词（如 LLM、大模型、RAG）在 `src/data/concepts.ts` 里维护。

`category`：`ai` | `data` | `tech` | `career` | `health`

## 其他内容
| 内容 | 文件 |
|---|---|
| 项目、经历、社交链接、小应用列表 | `src/data/site.ts` |
| 视频 | `src/data/videos.json`：填 `id`、`title`（不用带日期）、`date`、`category`；缩略图放 `public/images/videos/<id>.jpg`。`zh`/`en` 写简介；传了 B 站就加 `bilibili`（BV 号），可选 `titleZh` |
| 界面文案与首页介绍 | `src/i18n.ts` |
| 小应用 | 在 `src/data/site.ts` 的 `apps` 里加一条；纯前端应用放 `public/apps/<slug>/index.html` |

## 部署
网站在 https://liu431.github.io 。推送到 `master` 后，GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布，几分钟后生效：

```bash
git push
```

仓库是公开的，不要提交私人信息。旧版网站保存在 `old-site` 分支（Pshiny 的提案和 slides 链接指向它，不要删）。换域名时改 `astro.config.mjs` 里的地址。
