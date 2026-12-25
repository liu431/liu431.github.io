// 用法：npm run new -- my-post-slug
import fs from 'node:fs';
const slug = process.argv[2];
if (!/^[a-z0-9-]+$/.test(slug ?? '')) { console.error('用法: npm run new -- my-post-slug（小写字母、数字、连字符）'); process.exit(1); }
const date = new Date().toLocaleDateString('en-CA');
for (const lang of ['en', 'zh']) {
  const file = `src/content/posts/${lang}/${slug}.md`;
  if (fs.existsSync(file)) { console.error(`已存在: ${file}`); continue; }
  fs.writeFileSync(file, `---\ntitle: "${lang === 'zh' ? '标题' : 'Title'}"\ndescription: "${lang === 'zh' ? '一句话摘要' : 'One-line summary'}"\ndate: ${date}\nkeywords: []\ncategory: ai\ndraft: true\n---\n\n`);
  console.log('已创建', file);
}
