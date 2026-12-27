import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPIC_MAP, TOPIC_SLUGS, type Topic, type TopicSlug } from '../data/topics';

export type Article = CollectionEntry<'articles'>;
export type TopicCounts = Record<TopicSlug, number>;

/** The glob loader turns the file name (without .md) into the entry id / slug. */
export function articleSlug(article: Article): string {
  return article.id;
}

/** Newest first; ties broken by title, then by slug so ordering is stable. */
export function compareArticles(a: Article, b: Article): number {
  const byDate = b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
  if (byDate !== 0) return byDate;
  const byTitle = a.data.title.localeCompare(b.data.title, 'zh-Hans-CN');
  if (byTitle !== 0) return byTitle;
  return a.id.localeCompare(b.id);
}

/** All published (non-draft) articles, sorted by date descending. */
export async function getPublishedArticles(): Promise<Article[]> {
  const entries = await getCollection('articles', ({ data }) => data.draft !== true);
  return [...entries].sort(compareArticles);
}

function pad2(value: number): string {
  return value < 10 ? '0' + value : String(value);
}

/**
 * Dates in frontmatter are calendar dates (YYYY-MM-DD, parsed as UTC midnight).
 * Read them with UTC getters so the rendered day never shifts by time zone.
 */
export function formatDate(date: Date): string {
  return date.getUTCFullYear() + '年' + (date.getUTCMonth() + 1) + '月' + date.getUTCDate() + '日';
}

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** English long date for article meta, e.g. "26 December 2026" (UTC-safe). */
export function formatDateEnglish(date: Date): string {
  return date.getUTCDate() + ' ' + MONTHS_EN[date.getUTCMonth()] + ' ' + date.getUTCFullYear();
}

export function toISODate(date: Date): string {
  return date.getUTCFullYear() + '-' + pad2(date.getUTCMonth() + 1) + '-' + pad2(date.getUTCDate());
}

/** Primary topic = first entry of frontmatter topics. */
export function getPrimaryTopic(article: Article): Topic {
  return TOPIC_MAP[article.data.topics[0]];
}

export function getArticleTopics(article: Article): Topic[] {
  return article.data.topics.map((slug) => TOPIC_MAP[slug]);
}

export function countArticlesByTopic(articles: Article[]): TopicCounts {
  const counts = Object.fromEntries(TOPIC_SLUGS.map((slug) => [slug, 0])) as TopicCounts;
  for (const article of articles) {
    for (const slug of article.data.topics) {
      counts[slug] += 1;
    }
  }
  return counts;
}

export function getArticlesByTopic(slug: TopicSlug, articles: Article[]): Article[] {
  return articles.filter((article) => article.data.topics.includes(slug));
}

/**
 * Related articles: most shared topics first, then newest; remaining slots are
 * filled by the newest other articles (every candidate is included, so a
 * zero-overlap article still fills the list before older ones).
 */
export function getRelatedArticles(current: Article, articles: Article[], count = 3): Article[] {
  const currentTopics = new Set<TopicSlug>(current.data.topics);
  return articles
    .filter((article) => article.id !== current.id)
    .map((article) => ({
      article,
      shared: article.data.topics.filter((slug) => currentTopics.has(slug)).length,
    }))
    .sort((a, b) => b.shared - a.shared || compareArticles(a.article, b.article))
    .slice(0, count)
    .map((item) => item.article);
}

export interface HomepageSections {
  featured: Article | undefined;
  secondary: Article | undefined;
  latest: Article[];
  editorsPick: Article | null;
}

/**
 * Homepage line-up:
 * - featured: the article flagged featured (A3);
 * - secondary: newest non-featured article (A4);
 * - LATEST rail: newest articles excluding featured, secondary and the editor's pick
 *   (A2, B5, B6, B7 with the brief's eight sample articles);
 * - editorsPick: the article flagged editorsPick (A1).
 */
export function getHomepageSections(articles: Article[]): HomepageSections {
  const featured = articles.find((article) => article.data.featured) ?? articles[0];
  const rest = articles.filter((article) => article.id !== featured?.id);
  const secondary = rest.find((article) => !article.data.featured) ?? rest[0];
  const editorsPick = articles.find((article) => article.data.editorsPick) ?? null;
  const latest = rest
    .filter((article) => article.id !== secondary?.id && article.id !== editorsPick?.id)
    .slice(0, 4);
  return { featured, secondary, latest, editorsPick };
}
