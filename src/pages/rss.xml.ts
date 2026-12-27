import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { getPublishedArticles } from '../lib/articles';
import { withBase } from '../lib/urls';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();
  /* Astro.site is the origin (https://ailerie.github.io); the site lives under
     the /EQF/ base. @astrojs/rss resolves root-relative item links against the
     channel "site" URL with new URL(), which would drop the base, so channel
     link and every item link are written as absolute URLs that carry /EQF/. */
  const origin = context.site ?? new URL(SITE.url);
  const channelLink = new URL(withBase('/'), origin).href;

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: channelLink,
    trailingSlash: true,
    customData: '<language>' + SITE.language + '</language>',
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.publishedAt,
      description: article.data.excerpt,
      link: new URL(withBase('/articles/' + article.id + '/'), origin).href,
      author: article.data.author,
    })),
  });
}
