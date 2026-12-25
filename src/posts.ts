import { getCollection, type CollectionEntry } from 'astro:content';
import { langs, type Lang } from './i18n';

export type Post = CollectionEntry<'posts'> & { slug: string; lang: Lang; fallback: boolean };

/** 某语言的全部文章；缺少该语言版本时用另一种语言顶上 */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('posts', (p) => !p.data.draft);
  const map = new Map<string, Post>();
  for (const l of [...langs].sort((a) => (a === lang ? -1 : 1))) {
    for (const p of all) {
      const [pl, slug] = p.id.split('/') as [Lang, string];
      if (pl === l && !map.has(slug)) map.set(slug, Object.assign({}, p, { slug, lang: pl, fallback: pl !== lang }));
    }
  }
  // 没有日期的（外链文章）排在最后
  return [...map.values()].sort((a, b) => (b.data.date?.valueOf() ?? 0) - (a.data.date?.valueOf() ?? 0));
}

export const fmtDate = (d: Date | undefined, lang: Lang) =>
  d ? d.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : '';
