/**
 * Site-wide configuration — brand, navigation, contact placeholders.
 * Change the brand, contact e-mail or volume info here (and the canonical
 * URL in astro.config.mjs + public/robots.txt) instead of editing pages.
 */
export const SITE = {
  name: 'EASTQUANZHOUFORUM',
  tagline: '独立青年思想评论与创作 · 来自泉州',
  description:
    'EASTQUANZHOUFORUM 是一份由高中生主导的独立青年思想评论与创作平台，来自泉州，关注理论、社会、文学艺术与历史国际。',
  /**
   * Public site URL, including the deployment base (GitHub Pages project site).
   * Keep in sync with `site`/`base` in astro.config.mjs and public/robots.txt.
   */
  url: 'https://ailerie.github.io/EQF/',
  /** Leave empty to show “联系方式待公布”; never invent an address. */
  email: '',
  volume: 'VOL. 01 / 2026',
  motto: '青年 · 独立 · 思想',
  establishedYear: 2026,
  language: 'zh-CN',
  locale: 'zh_CN',
} as const;

export const NAV_ITEMS = [
  { key: 'topics', label: 'Topics', href: '/topics/' },
  { key: 'latest', label: 'Latest', href: '/latest/' },
  { key: 'about', label: 'About', href: '/about/' },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]['key'];

export const EDITORS_NOTE = {
  title: '我们相信，严肃的思考不必等到成年以后。',
  body:
    'EASTQUANZHOUFORUM 是一份由高中生主导的独立青年思想评论与创作平台。我们把理论、社会调查、文学艺术与历史国际放到同一张桌面上，诚实地提问，耐心地论证，认真地写作——不为流量制造对立，也不把复杂的问题简化成口号。',
} as const;

export const SAMPLE_STATEMENT =
  '本站目前为静态样稿版本，文章、署名与配图仅用于呈现版式与编辑标准；除图片外，文章内容与作者均为虚构示例。';

export const CONTACT_LABEL = SITE.email ? SITE.email : '联系方式待公布';
