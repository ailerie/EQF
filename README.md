# EASTQUANZHOUFORUM

独立青年思想评论与创作 · 来自泉州

本站是 **EASTQUANZHOUFORUM** 的静态站点源码：一份由高中生主导的独立青年思想评论与创作平台的样稿版本。站点包含首页、Latest、Topics 总览与 16 个栏目页、文章详情、About 与 404 页面，并提供 RSS、sitemap 与 favicon。

- **发布地址**：<https://ailerie.github.io/EQF/>（GitHub Pages 项目站点，仓库 <https://github.com/ailerie/EQF>，默认分支 `main`）
- **部署基路径（base）**：固定为 `/EQF/`；根路径 <https://ailerie.github.io/> 是另一个仓库的站点，本项目只发布在 `/EQF/` 下，所有站内链接与资源都带这个前缀。

> **样稿声明**：本站目前为静态样稿版本，文章、署名与配图仅用于呈现版式与编辑标准；除图片外，文章内容与作者均为虚构示例。联系方式待公布。

## 技术栈

- [Astro](https://astro.build) 7（纯静态输出，无客户端框架；仅有两段极小的内联原生 JavaScript：一段给 `html` 加 `js` 类，一段在约 0.95 秒后用 `IntersectionObserver` 触发入场动效；开屏动画本身是 CSS 动画，不依赖脚本计时）
- [Tailwind CSS](https://tailwindcss.com) v4，通过 `@tailwindcss/vite` 插件接入（**不使用** `tailwind.config.js`，也**不使用** `@astrojs/tailwind`）
- `@tailwindcss/typography` 用于文章正文排版，细节在 `src/styles/global.css` 的 `.prose-eqf` 中覆盖
- `@fontsource/anton` 本地打包 Anton 展示字体；中文标题衬线、正文/元数据无衬线使用系统字体栈
- `@astrojs/rss` 生成 RSS，`@astrojs/sitemap` 生成 sitemap

站内没有暗色模式、阴影、渐变或花哨动效；唯一使用圆角的元素是栏目标签（圆点 / 胶囊）。Topics 导航面板由原生 `<details>/<summary>` 实现，不依赖 JavaScript。

## 快速开始

```bash
npm install      # 安装依赖
npm run dev      # 启动本地开发服务器（AGENTS.md 建议：astro dev --background，配合 astro dev status / logs / stop）
npm run build    # 构建到 dist/
npm run preview  # 本地预览构建产物
```

本地开发与预览地址都带 base：**<http://localhost:4321/EQF/>**（`npm run dev` / `npm run preview` 默认端口 4321；如果改用其他端口，路径仍是 `/EQF/`）。直接访问根路径 `/` 不会进入本站页面。

构建产物是纯静态文件，位于 `dist/`；仓库已配置 GitHub Actions workflow（`.github/workflows/deploy.yml`）在推送到 `main` 后自动构建并发布到 GitHub Pages。`dist/` 也可以部署到任意静态托管，但请保持 base 为 `/EQF/`（或同步修改 base、`SITE.url` 与 `robots.txt`）。

## 目录结构

```
.
├── astro.config.mjs          # site（https://ailerie.github.io）、base（/EQF/）、trailingSlash、sitemap、Tailwind Vite 插件
├── package.json
├── public/
│   ├── favicon.svg / .ico    # 站点图标（纸色底、炭黑边框、墨绿横杠的品牌标记）
│   ├── robots.txt            # 指向 sitemap-index.xml
│   └── images/articles/      # 文章配图（1400px 宽横图，约 50–350 KB）
├── src/
│   ├── config.ts             # 站点名称、标语、描述、域名、卷号、编辑部的话、示例稿声明
│   ├── content.config.ts     # 文章集合（glob + Zod schema）
│   ├── data/topics.ts        # 栏目分类唯一数据源：4 组 × 4 子题
│   ├── lib/articles.ts       # 文章查询、排序、日期格式化、相关文章、首页分区
│   ├── lib/urls.ts           # withBase()：为所有站内 URL 加上 /EQF/ 基路径（幂等）
│   ├── styles/global.css     # Tailwind v4 主题、组件与正文排版
│   ├── layouts/BaseLayout.astro  # 头部、SEO、OG、JSON-LD、RSS 链接、页脚
│   ├── components/           # SiteHeader、SiteFooter、TopicsPanel、ArticleCard、TopicTags、ArrowLink
│   ├── content/articles/     # 文章 Markdown（内容团队维护）
│   └── pages/
│       ├── index.astro       # 首页
│       ├── latest.astro      # 全部文章
│       ├── topics/index.astro    # 栏目总览
│       ├── topics/[topic].astro  # 16 个栏目页
│       ├── articles/[slug].astro # 文章详情
│       ├── about.astro
│       ├── 404.astro
│       └── rss.xml.ts
└── CREDITS.md                # 配图来源与许可（内容团队维护）
```

## 如何新增或修改文章

文章存放在 `src/content/articles/`，**文件名即网址 slug**：`src/content/articles/return-to-gramsci.md` 对应 `/EQF/articles/return-to-gramsci/`。构建时会校验 frontmatter，不符合 schema 的字段会直接报错。

### Frontmatter 字段

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `title` | string | 是 | 文章标题 |
| `dek` | string | 是 | 标题下的导语（衬线大字） |
| `excerpt` | string | 是 | 摘要：用于 IN BRIEF、卡片、RSS 与页面 description |
| `author` | string | 是 | 作者署名 |
| `authorNote` | string | 是 | 作者简介（示例稿统一为「高中在读 · 示例笔名」） |
| `publishedAt` | date | 是 | 发布日期（`YYYY-MM-DD`），按 UTC 格式化显示中文日期 |
| `topics` | string[] | 是 | 1–3 个栏目 slug（见下方列表）；第一个为主栏，决定面包屑与栏目归属 |
| `tags` | string[] | 是 | 2–4 个关键词 |
| `cover` | string | 是 | 配图路径，如 `/images/articles/<slug>.jpg`（写不带 base 的站内根相对路径，构建时自动加 `/EQF/`） |
| `coverAlt` | string | 是 | 配图替代文本 |
| `coverCredit` | string | 是 | 配图署名/来源，同时展示在图注与文末 |
| `readingTime` | number | 是 | 阅读时间（整数分钟），显示为「Reading Time: N 分钟」 |
| `featured` | boolean | 否 | 默认 `false`；首页首屏中间的主推文章 |
| `editorsPick` | boolean | 否 | 默认 `false`；首页 EDITOR'S PICK 文章 |
| `draft` | boolean | 否 | 默认 `false`；`true` 时不会生成页面、不出现在列表、RSS 与 sitemap 中 |
| `sample` | boolean | 否 | 默认 `true`；在文章页显示「SAMPLE DRAFT · 示例稿」标记 |

### 示例

```markdown
---
title: '重返葛兰西：霸权、同意与青年的位置'
dek: '当“霸权”被简化为洗脑、当“同意”被误读为顺从，葛兰西留给青年的其实是一套工具……'
excerpt: '葛兰西在狱中写下的“霸权”并不等于文化控制……'
author: '林知远'
authorNote: '高中在读 · 示例笔名'
publishedAt: 2026-12-20
topics: [left-wing-theory, history-of-ideas]
tags: [Gramsci, Hegemony, Civil Society, Youth]
cover: /images/articles/return-to-gramsci.jpg
coverAlt: '书架上密排的旧书书脊，被侧光打亮'
coverCredit: 'Photo: Peter Herrmann / Unsplash'
readingTime: 6
featured: false
editorsPick: true
---

正文使用标准 Markdown：二级/三级标题、引用、列表、表格、图片与链接均可。
```

配图放在 `public/images/articles/`，当前样稿为 1400px 宽横图（约 3:2 或 4:3），每张约 50–350 KB；建议使用宽度不低于 1200px 的横图 JPG，并把来源与许可记录在根目录 `CREDITS.md`。

### 页面生成逻辑

- 只发布 `draft` 不为 `true` 的文章；按 `publishedAt` 倒序，日期相同按标题排序。
- 首页首屏：`featured: true` 的文章为主推（缺省取最新一篇）；其余文章中最新一篇为左侧次条；右侧 LATEST 列出 4 篇（排除主推、次条与编辑推荐）。
- EDITOR'S PICK 取 `editorsPick: true` 的文章（缺省不展示该区块）。
- 栏目页按文章 `topics` 包含该栏目自动汇总；相关文章优先取共享栏目数最多的 3 篇，不足时用最新文章补齐。
- 没有任何文章时，首页、Latest、栏目页都会显示「文章即将刊出。」等空状态，不会崩溃。

## 如何修改品牌、导航、栏目与域名

- **站点信息**：`src/config.ts` 的 `SITE`（名称、标语、描述、域名、邮箱、卷号、格言）。`email` 为空时页脚与 About 显示「联系方式待公布」；填入后自动变成 `mailto:` 链接。
- **导航项**：`src/config.ts` 的 `NAV_ITEMS`（Topics / Latest / About）以及 `src/components/SiteHeader.astro`。
- **栏目分类**：`src/data/topics.ts` 是唯一数据源。增减子题时同时修改 `TOPIC_SLUGS`、`TOPICS` 与所属 `TOPIC_GROUPS`；文章 schema 的栏目枚举会自动跟随 `TOPIC_SLUGS`。Topics 面板、Topics 总览、栏目页、页脚与首页 TOPICS 区都由它生成，文章数量自动统计。
- **发布位置（site / base）**：当前固定为 GitHub Pages 项目站点 `https://ailerie.github.io/EQF/`。涉及三处，必须一起改：
  - `astro.config.mjs`：`site: 'https://ailerie.github.io'`（仅域名）与 `base: '/EQF/'`（路径前缀，dev 与 build 都生效）；
  - `src/config.ts`：`SITE.url = 'https://ailerie.github.io/EQF/'`（完整地址，含 base）；
  - `public/robots.txt`：`Sitemap: https://ailerie.github.io/EQF/sitemap-index.xml`。
  canonical、OG/Twitter 图片、JSON-LD、RSS 频道与条目链接、sitemap 都由此生成；站内所有 `href`/`src` 统一走 `src/lib/urls.ts` 的 `withBase()`（基于 `import.meta.env.BASE_URL`，幂等）。新增页面或组件时，站内根相对路径（`/` 开头）也要用 `withBase()` 包一层，不要在模板里手写 `/EQF/`，也不要把根站 `https://ailerie.github.io/` 的路径当成站内链接。
  - 若要迁到自定义域名或用户主页（`https://<user>.github.io`），把 base 改为 `'/' `（或删掉 `base`）并同步上面三处即可；`withBase()` 在 base 为 `/` 时原样返回。
- **站点图标**：`public/favicon.svg`（矢量）与 `public/favicon.ico`（16/32px）。

## 视觉规范摘要

全部样式在 `src/styles/global.css` 中以 Tailwind v4 的 CSS-first 方式声明：

- 纸色 `#FAF9F6` / 深纸色 `#F2F0EA` / 炭黑 `#1A1A1A` / 墨绿 `#1F4D3F`，细线 `#D8D4CA` 与强线 `#1A1A1A`。
- 英文展示字 Anton（大写、紧字距）；中文标题衬线栈、正文与元数据无衬线栈；小号英文标签为无衬线大写、加宽字距。
- 圆角只用于栏目标签的圆点与胶囊：卡片与 LATEST 列表中的标签默认是彼此略微重叠的彩色圆点（16 个子题共用六色循环调色板，颜色只用于标签），鼠标悬停或键盘聚焦时整行展开为圆角胶囊并显示大写栏目名；触屏与窄屏（< 768px）始终显示胶囊。
- 标签以外圆角半径全部为 0、无 box-shadow、无渐变、无暗色模式；交互只改变颜色或下划线。
- 卡片（首页 LATEST ARTICLES、Latest、栏目页、相关文章）统一为：4:3 配图、小号日期、衬线标题、衬线作者、底部彩色标签；不放摘要与阅读时间，列与列之间用 1px 竖线分隔。
- 开屏与入场动效：`html.js` 下首帧全空（页头与正文全部隐藏，无闪现）。页头三条 1px 横线（标语下细线、导航上/下强线）先后自左向右划出（150 / 300 / 450 ms 起，各 0.72 秒）；随后站名 EASTQUANZHOUFORUM 自下上移 18px 并淡入（640 ms 起，0.9 秒），再是标语、格言、卷号（各 0.5 秒）与三个导航项（各 0.55 秒）错峰淡入（750 / 820 / 890 / 950 ms 起，相邻 60–80 ms），整条页头标称约 1.66 秒、冷加载实测约 1.69–1.76 秒稳定。`IntersectionObserver` 在约 950 ms 后才开始观察正文：带 `data-reveal` 的细线（`rule` / `vrule`）、标题与内容块，以及卡片网格的竖线、卡片子元素和 `.prose-eqf` 正文的子元素进入视口时加上 `.is-visible`，按 `--reveal-delay` / `--col-delay` 错落播放，触发一次后即取消观察。每个区块内部顺序统一为横线 → 主标题 → 竖线 → 内容：页首内容横线约 1.0 秒开始，h1 从约 1.3 秒起、时长 0.95 秒，首页 hero 约 2.7 秒内全部到位。只改变 `opacity` 与 `transform`，不产生布局位移；卡片子元素加 `will-change: opacity, transform` 以避免 Chromium 误报布局偏移，Anton 字体在 `<head>` 中预加载（`<link rel="preload">`）以避免字体切换偏移。无 JavaScript、`prefers-reduced-motion: reduce` 与打印时全部直接显示（相关脚本只有 `src/layouts/BaseLayout.astro` 中的两段内联代码）。
- 文章正文宽 `45rem`，无衬线 17–18px、行高 1.95；标题衬线；链接墨绿下划线；引用为 1px 炭黑左边框、不用斜体；列表为方形符号；表格在窄屏可横向滚动。
- `@tailwindcss/typography` 的 `.prose` 基础样式中 `kbd`/`pre` 自带圆角与阴影，已在未分层的 `.prose-eqf` 中归零覆盖（编译产物仍会保留插件原值，属预期残留）。

## 常见问题

- **构建报 frontmatter 字段错误**：按上表补全字段；`topics` 只能使用 `src/data/topics.ts` 中存在的 slug，`tags` 为 2–4 个。
- **文章没出现在网站上**：检查是否设置了 `draft: true`。
- **图片不显示**：确认文件在 `public/images/articles/`，frontmatter 中 `cover` 以 `/` 开头且不带 base（例如 `/images/articles/xxx.jpg`，构建时会自动加上 `/EQF/`）。
- **投稿联系方式**：尚未公布。在正式公布前请勿通过其他渠道发送稿件。

## 部署（GitHub Pages）

- **站点**：<https://ailerie.github.io/EQF/>
- **仓库**：<https://github.com/ailerie/EQF>，默认分支 `main`
- **工作流**：`.github/workflows/deploy.yml`（由仓库维护者管理；推送到 `main` 或手动触发后执行 `npm ci` / `npm run build` 并用 GitHub Pages 官方 Action 部署 `dist/`）
- **首次启用**：在仓库 **Settings → Pages → Build and deployment** 中把 **Source** 选为 **GitHub Actions**（不是 "Deploy from a branch"）。
- **根站说明**：<https://ailerie.github.io/> 是另一个仓库的站点，本项目只发布在 `/EQF/` 子路径下；不要向本仓库添加 `CNAME`，也不要改动根站仓库。

发布前本地核对：

1. 如需要，在 `src/config.ts` 填写 `email`（留空时页面显示「联系方式待公布」）。
2. `npm run build`，确认 `dist/` 中包含 `index.html`、`latest/`、`topics/`（16 个栏目页）、`articles/`（每篇文章一个目录）、`about/`、`404.html`、`rss.xml`、`sitemap-index.xml`、`sitemap-0.xml`、`robots.txt` 与 favicon。
3. 可选：`npm run preview` 后访问 <http://localhost:4321/EQF/> 检查页面与资源；确认 `dist/rss.xml` 的频道与条目链接、`dist/sitemap-0.xml` 的地址都以 `https://ailerie.github.io/EQF/` 开头。`sitemap-index.xml` 已在 `robots.txt` 中声明。

## 许可与致谢

站点代码仅用于 EASTQUANZHOUFORUM 样稿；文章为虚构示例，配图的来源、作者与许可详见 `CREDITS.md`。
