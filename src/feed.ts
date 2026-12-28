import { projects } from './data/site';
import videos from './data/videos.json';
import { prefix, type Lang } from './i18n';
import { getPosts } from './posts';

export interface Item { type: 'post' | 'video' | 'project'; url: string; title: string; description: string; date?: Date; when?: string; category: 'ai' | 'data' | 'tech' | 'career' | 'health'; image?: string; source?: string; links?: { label: string; url: string }[] }

/** 文章、视频和项目合在一起，按时间倒序；没有日期的排最后 */
export async function getFeed(lang: Lang): Promise<Item[]> {
  const posts: Item[] = (await getPosts(lang)).map((p) => ({ type: 'post', url: `${prefix(lang)}/blog/${p.slug}/`, title: p.data.title, description: p.data.description, date: p.data.date, category: p.data.category, image: p.data.cover, source: p.data.external ? p.data.sourceName : undefined, links: p.data.links }));
  // 属于某个系列的单集（如读书会各章）只在系列文章里给链接，不单独列出
  const clips: Item[] = videos.filter((v) => !v.series).map((v) => ({ type: 'video', url: `${prefix(lang)}/videos/${v.slug}/`, title: (lang === 'zh' && v.titleZh) || v.title, description: v[lang], date: v.date ? new Date(v.date) : undefined, category: v.category as Item['category'], image: `/images/videos/${v.id}.jpg` }));
  // 项目只有年份：按结束年份排序，显示时用原来的年份文字
  const work: Item[] = projects.map((p) => ({ type: 'project', url: p.url, title: p[lang][0], description: p[lang][1], date: new Date(`${p.date.slice(-4)}-01-01`), when: p.date, category: p.category, image: `/images/covers/${p.cover}.svg`, source: p.source, links: 'links' in p ? p.links?.map((l) => ({ label: l[lang], url: l.url })) : undefined }));
  return [...posts, ...clips, ...work].sort((a, b) => (b.date?.valueOf() ?? 0) - (a.date?.valueOf() ?? 0));
}
