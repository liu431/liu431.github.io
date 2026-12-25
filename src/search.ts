import { concepts } from './data/concepts.ts';

export interface Doc { type: 'post' | 'video' | 'project'; url: string; title: string; description: string; keywords: string; body: string; date: string }

/** 英文按整词匹配（"ai" 不会匹配到 "train"），中文按子串匹配 */
function count(text: string, term: string) {
  const esc = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = /^[\x00-\x7f]+$/.test(term) ? `(?<![a-z0-9])${esc}(?:s|es)?(?![a-z0-9])` : esc;
  return (text.match(new RegExp(re, 'g')) ?? []).length;
}

/** 把查询拆成词，并用主题词表扩展；直接输入的词权重为 1，扩展词更低 */
function expand(query: string) {
  const q = query.toLowerCase().trim();
  const known = concepts.flat().filter((t) => count(q, t));
  const terms = new Map<string, number>();
  for (const t of [q, ...q.split(/[\s,，、]+/), ...known]) if (t) terms.set(t, 1);
  for (const group of concepts) {
    if (group.some((t) => terms.get(t) === 1)) for (const t of group) if (!terms.has(t)) terms.set(t, 0.4);
  }
  return terms;
}

export function search(docs: Doc[], query: string) {
  const terms = expand(query);
  return docs
    .map((doc) => {
      let score = 0;
      for (const [term, w] of terms) {
        const inBody = count(doc.body.toLowerCase(), term);
        score += w * ((count(doc.title.toLowerCase(), term) ? 10 : 0) + (count(doc.keywords.toLowerCase(), term) ? 8 : 0)
          + (count(doc.description.toLowerCase(), term) ? 4 : 0) + Math.min(inBody, 5));
      }
      return { doc, score };
    })
    .filter((r) => r.score >= 3) // 过滤掉只是顺带提了一下的内容
    .sort((a, b) => b.score - a.score || b.doc.date.localeCompare(a.doc.date));
}
