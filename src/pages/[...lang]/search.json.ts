import { langPaths, type Lang, prefix } from '../../i18n';
import { getPosts } from '../../posts';
import { projects } from '../../data/site';
import videos from '../../data/videos.json';
import type { Doc } from '../../search';
export const getStaticPaths = langPaths;

const plain = (md: string) => md.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/[#*_>`\[\]\\]/g, ' ').replace(/\s+/g, ' ');

export async function GET({ props }: { props: { lang: Lang } }) {
  const { lang } = props;
  const docs: Doc[] = [
    ...(await getPosts(lang)).map((p): Doc => ({ type: 'post', url: `${prefix(lang)}/blog/${p.slug}/`, title: p.data.title, description: p.data.description, keywords: p.data.keywords.join(', '), body: plain(p.body ?? ''), date: p.data.date?.toISOString().slice(0, 10) ?? '' })),
    ...videos.filter((v) => !v.series).map((v): Doc => ({ type: 'video', url: `${prefix(lang)}/videos/${v.slug}/`, title: (lang === 'zh' && v.titleZh) || v.title, description: v[lang], keywords: v.titleZh ? `${v.title}, ${v.titleZh}` : '', body: '', date: v.date ?? '' })),
    ...projects.map((p): Doc => ({ type: 'project', url: p.url, title: p[lang][0], description: p[lang][1], keywords: `${p.tags.join(', ')}, ${p.en[0]}`, body: '', date: p.date.slice(-4) })),
  ];
  return new Response(JSON.stringify(docs), { headers: { 'Content-Type': 'application/json' } });
}
