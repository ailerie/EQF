/**
 * Single source of truth for the taxonomy: 4 groups, 16 topics.
 * Slugs are fixed by the build brief and must match article frontmatter.
 */
export const TOPIC_SLUGS = [
  'left-wing-theory',
  'political-philosophy',
  'history-of-ideas',
  'contemporary-debates',
  'investigative-reports',
  'campus-observer',
  'youth-conditions',
  'urban-rural',
  'literary-criticism',
  'book-reviews',
  'film-image',
  'cultural-criticism',
  'global-left',
  'international-affairs',
  'historical-studies',
  'area-studies',
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

/**
 * Tag palette. Topics cycle through these six colours by their order in TOPICS,
 * so the tags of one article get different colours. Every colour carries white
 * text at 4.5:1 or better (checked against WCAG 2.x relative luminance).
 */
export const TOPIC_PALETTE = [
  '#1F4D3F', // green
  '#B4520E', // orange
  '#A32A24', // red
  '#1F4E79', // blue
  '#6D2E6C', // plum
  '#0F5E5C', // teal
] as const;

export type TopicColor = (typeof TOPIC_PALETTE)[number];

export type TopicGroupSlug = 'theory' | 'society' | 'culture' | 'world';

export interface TopicGroup {
  slug: TopicGroupSlug;
  /** English group label, displayed uppercase. */
  name: string;
  nameZh: string;
  /** Short Chinese note for cards and panels. */
  description: string;
}

export interface Topic {
  slug: TopicSlug;
  /** English topic label as fixed by the brief. */
  name: string;
  description: string;
  group: TopicGroupSlug;
  /** Tag colour from TOPIC_PALETTE, cycling by position in TOPICS. */
  color: TopicColor;
}

export const TOPIC_GROUPS: readonly TopicGroup[] = [
  {
    slug: 'theory',
    name: 'THEORY & THOUGHT',
    nameZh: '理论与思想',
    description: '理论、观念与争论：左翼传统、政治哲学与当代思想。',
  },
  {
    slug: 'society',
    name: 'SOCIETY & REPORTING',
    nameZh: '社会与现场',
    description: '社会、青年与现场：从校园到城乡的调查与观察。',
  },
  {
    slug: 'culture',
    name: 'LITERATURE & ARTS',
    nameZh: '文学与艺术',
    description: '文学、书与影像：在作品中理解时代与自我。',
  },
  {
    slug: 'world',
    name: 'HISTORY & WORLD',
    nameZh: '历史与世界',
    description: '历史、区域与国际：把中国青年放进更大的世界。',
  },
];

/** The 16 topics without colour; colours are attached below by position. */
const TOPIC_DEFINITIONS: readonly Omit<Topic, 'color'>[] = [
  {
    slug: 'left-wing-theory',
    name: 'Left-Wing Theory',
    description: '左翼理论与社会主义思想传统，从经典文本到当代争论。',
    group: 'theory',
  },
  {
    slug: 'political-philosophy',
    name: 'Political Philosophy',
    description: '自由、民主、正义、权力与公共生活。',
    group: 'theory',
  },
  {
    slug: 'history-of-ideas',
    name: 'History of Ideas',
    description: '观念如何形成、传播并改变历史。',
    group: 'theory',
  },
  {
    slug: 'contemporary-debates',
    name: 'Contemporary Debates',
    description: '技术、青年与当代社会热点中的理论问题。',
    group: 'theory',
  },
  {
    slug: 'investigative-reports',
    name: 'Investigative Reports',
    description: '深入具体场域的调查、访谈与观察。',
    group: 'society',
  },
  {
    slug: 'campus-observer',
    name: 'Campus Observer',
    description: '校园生活、教育与青年文化。',
    group: 'society',
  },
  {
    slug: 'youth-conditions',
    name: 'Youth Conditions',
    description: '升学、就业、流动与青年的处境。',
    group: 'society',
  },
  {
    slug: 'urban-rural',
    name: 'Urban & Rural',
    description: '城市、县城与乡村的空间变迁。',
    group: 'society',
  },
  {
    slug: 'literary-criticism',
    name: 'Literary Criticism',
    description: '文学文本细读与批评。',
    group: 'culture',
  },
  {
    slug: 'book-reviews',
    name: 'Book Reviews',
    description: '书评、阅读札记与思想资源。',
    group: 'culture',
  },
  {
    slug: 'film-image',
    name: 'Film & Image',
    description: '电影、摄影与视觉文化。',
    group: 'culture',
  },
  {
    slug: 'cultural-criticism',
    name: 'Cultural Criticism',
    description: '流行文化、媒介与日常生活的批评。',
    group: 'culture',
  },
  {
    slug: 'global-left',
    name: 'Global Left',
    description: '世界左翼运动、组织与思想。',
    group: 'world',
  },
  {
    slug: 'international-affairs',
    name: 'International Affairs',
    description: '国际政治、经济与全球议题。',
    group: 'world',
  },
  {
    slug: 'historical-studies',
    name: 'Historical Studies',
    description: '历史事件、人物与史学方法。',
    group: 'world',
  },
  {
    slug: 'area-studies',
    name: 'Area Studies',
    description: '区域研究：东亚、东南亚、中东、拉美等。',
    group: 'world',
  },
];

export const TOPICS: readonly Topic[] = TOPIC_DEFINITIONS.map((topic, index) => ({
  ...topic,
  color: TOPIC_PALETTE[index % TOPIC_PALETTE.length],
}));

export const TOPIC_MAP = Object.fromEntries(
  TOPICS.map((topic) => [topic.slug, topic]),
) as Record<TopicSlug, Topic>;

export function topicsByGroup(group: TopicGroupSlug): Topic[] {
  return TOPICS.filter((topic) => topic.group === group);
}

export function getTopicGroup(slug: TopicGroupSlug): TopicGroup {
  const group = TOPIC_GROUPS.find((item) => item.slug === slug);
  if (!group) {
    throw new Error('Unknown topic group: ' + slug);
  }
  return group;
}
