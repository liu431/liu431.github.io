import rss from '@astrojs/rss';
import { ui, langPaths, prefix } from '../../i18n';
import { getPosts } from '../../posts';
export const getStaticPaths = langPaths;
export async function GET({ props, site }) {
  const posts = (await getPosts(props.lang)).filter((p) => !p.fallback && p.data.date);
  return rss({
    title: ui[props.lang].name,
    description: ui[props.lang].tagline,
    site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `${prefix(props.lang)}/blog/${p.slug}/` })),
  });
}
