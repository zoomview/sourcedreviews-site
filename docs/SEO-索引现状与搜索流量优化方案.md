# Sourcedreviews — 索引现状与搜索流量优化方案

- 编制日期：2026-11-30
- 站点：https://sourcedreviews.com/
- 数据来源：Google Search Console（属性 `https://sourcedreviews.com/`）实时报告 + 生产站代码与 HTTP 实测
- GSC 报告数据快照时间：网页索引编制 `2026-11-27`，站点地图最后读取 `2026-11-26`

---

## 0. GSC 连接方式（可复用）

| 项目 | 结果 |
| --- | --- |
| 是否已连接 | **是**，已用本机 Chrome 的 Google 登录态直接读取 GSC 实时数据 |
| 登录账号 | `hrbeuzoom@gmail.com`（qu wong） |
| 可访问属性 | **URL 前缀属性 `https://sourcedreviews.com/`** ✅ |
| 不可访问属性 | 域名属性 `sc-domain:sourcedreviews.com` ❌（提示"您无权访问此资源"） |
| 结论 | 你的 GSC 里登记的是 URL 前缀属性，不是域名属性。若以后要加 www 变体或做域名迁移，需另外添加域名属性 |

---

## 1. 索引现状（核心数据）

### 1.1 网页索引编制 — 所有已知网页（2026-11-27）

| 状态 | 数量 | 占比 | 来源 | 含义 |
| --- | --- | --- | --- | --- |
| ✅ 已编入索引 | **6** | 9.8% | — | 能出现在 Google 搜索结果里 |
| ❌ 未编入索引 | **55** | 90.2% | — | 无法出现在 Google 搜索结果里 |
| ├ 未找到 (404) | 4 | 6.6% | 网站 | Google 请求的 URL 返回 404 |
| ├ 已抓取 - 尚未编入索引 | **30** | 49.2% | Google 系统 | 抓过了，但判定不值得收录 |
| └ 已发现 - 尚未编入索引 | 21 | 34.4% | Google 系统 | 通过 sitemap 发现，还没排到抓取 |

### 1.2 唯一被收录的 6 个 URL

| URL | 最后抓取日期 |
| --- | --- |
| `/`（首页） | 2026-09-25 |
| `/categories/style/` | 2026-10-26 |
| `/categories/gifts/` | 2026-10-12 |
| `/reviews/best-cold-brew-coffee-makers-2026/` | 2026-10-27 |
| `/reviews/best-mechanical-keyboards-2026/` | 2026-10-13 |
| `/reviews/best-standing-desks-2026/` | 2026-10-13 |

**两个致命信号：**

1. **首页最后抓取是 2026-09-25 —— 距今 2 个月零 5 天。** 首页 HTML 里挂着全部 44 篇评测链接，Google 两个月没回来重抓。说明站点抓取预算已被压到极低，且 Google 认为首页变化价值不高。
2. **被收录的是 9–10 月那批老页面，之后新增的 40 多篇（含 GOLDENMATE / Resilia / Seed / TCL / GROWNSY 全部）一个都没进索引。** 新内容进索引的通道是断的。

### 1.3 站点地图报告

| 指标 | 值 |
| --- | --- |
| 提交的站点地图 | `/sitemap.xml` |
| 提交日期 | 2026-09-24 |
| 上次读取时间 | 2026-11-26 |
| 状态 | **成功** |
| 已提交的网址数 | 50（当前实际 52） |
| 已发现的视频 | 0 |

### 1.4 搜索表现

| 指标 | 值 |
| --- | --- |
| 网页搜索点击（概览页） | **2**（累计） |
| 效果报告 | Search Analytics 是重 JS 应用，自动化读取超时；需手动打开查看曝光/查询词 |

概览页同时给出告警：`/reviews/best-slow-cookers-2026/` 的展示次数比平时少 68%。

---

## 2. 代码层取证：为什么 30 个 URL「已抓取但未收录」

下面每一条都是对生产站 HTML / 仓库源码的实测结果，不是推测。

### 2.1 内部链接：站点只有一层

| 检查项 | 实测结果 | 影响 |
| --- | --- | --- |
| 评测页 → 其他评测页的正文内链 | **0 条** | 44 篇评测互不连通，没有主题集群，Google 只能靠 sitemap 冷启动 |
| 每页内部链接总数 | 32–38 条 | 但全部来自导航/分类/页脚，属于"模板链接"，传递不到编辑权重 |
| 首页 → 评测链接 | 44 条 | 唯一的主干 |

> 站点实际结构是「首页 → 44 篇评测」的单层扇形，没有任何评测之间的横向链接。新文章只能等 Google 主动回访首页，而首页两个月没被回访。

### 2.2 结构化数据：缺 3 个关键字段

实测 `src/pages/reviews/[slug].astro` 产出的 JSON-LD：

| 字段 | 现状 | 影响 |
| --- | --- | --- |
| `Article.image` | **缺失** | Google 头条/图片富媒体摘要的硬性必填项，缺失即失去图片富结果资格 |
| `Article.dateModified` | `article.data.date.toISOString()`，**与 `datePublished` 完全相同** | 全站 44 篇都在声明"从未修改过"。内容改过却报旧日期，属于结构性数据不准确 |
| `Product` / `ItemList` / `FAQPage` | **全部没有** | "best X" 类页面最值钱的富结果类型完全没用上 |
| `publisher.logo` | `favicon.svg` | Google 建议 logo ≥112×112，SVG favicon 不满足 |
| `Person` 节点 | 有 `@id`，但**没有指向独立作者页的 `url`** | 作者实体无法被单独索引，E-E-A-T 信号弱 |
| `/authors/` 页 | 200，但只有 2 个作者锚点、**无 Person schema** | 作者页几乎是空的 |

### 2.3 图片与页面体验

实测任一评测页：

| 检查项 | 实测结果 | 影响 |
| --- | --- | --- |
| `<img>` 的 `width`/`height` 属性 | **0 张有** | 图片加载时布局跳动，CLS 直接踩雷 |
| `loading="lazy"` | **0 张有** | 首屏之外的全部图片也立即加载，拖慢 LCP |
| `decoding="async"` | 0 张 | — |
| `<picture>` / `srcset` / 响应式图片 | **0 处** | 移动端在下载桌面尺寸原图 |
| LCP 图 preload / `fetchpriority="high"` | **无** | 首屏关键图没有优先级提示 |
| 正文图片数量 | 6 张 | — |

### 2.4 标题与摘要

| 检查项 | 实测结果 |
| --- | --- |
| 标题长度 > 65 字符 | **44 / 44 篇评测页全部超标**，实际长度 70–134 字符 |
| 最长标题 | `/reviews/resilia-ceylon-cinnamon-review/` — **134 字符** |
| meta description > 165 字符 | **24 篇** |
| meta description < 70 字符 | 5 篇（最短 3 字符） |
| 重复 description | 3 篇 Resilia 文章共用同一条 description |

> 注：早前一次审计曾报"3 篇 Resilia 的 description 只有 7 字符"，那是脚本被英文撇号截断导致的误报，已用修正后的解析复核，实际摘要完整。

### 2.5 sitemap 覆盖不全

| 检查项 | 实测结果 |
| --- | --- |
| 生产站已构建页面 | **60** |
| sitemap 提交 URL | **52** |
| **未提交** | `/categories/`、`/categories/blog/`、`/categories/gifts/`、`/categories/home-garden/`、`/categories/kitchen/`、`/categories/reviews/`、`/categories/style/`、`/categories/tech/` 共 **8 个** |
| sitemap `lastmod` 分布 | 22 个页面全是 `2026-09-24`，其余散落在 11 月 |

**8 个分类页一个都没提交，其中 `/categories/reviews/` 正是全站导航里"Reviews"入口的落点。** 而 GSC 里被收录的两个分类页（style、gifts）恰恰是靠内链被发现、没靠 sitemap。

### 2.6 已知 404

| URL | 状态 | 说明 |
| --- | --- | --- |
| `/reviews/` | **404** | 站点没有评测索引页，但这个路径被外部引用过 |

其余导航路径（`/categories/` 全系、`/about/`、`/our-method/`、`/editorial-policy/`、`/privacy-policy/`、`/contact/`、`/authors/`、`/affiliate-disclosure/`）全部 200 正常。

### 2.7 性能实测（curl，非推测）

| 路径 | TTFB | 总耗时 | 大小 |
| --- | --- | --- | --- |
| `/` | 1.3–2.5s | 1.3–2.8s | 53,967 B |
| `/reviews/best-blenders-2026/` | 0.78s | 0.78s | 24,519 B |
| `/categories/kitchen/` | 1.50s | 1.50s | 23,034 B |
| `/authors/` | 0.76s | 0.76s | 7,939 B |

性能不构成硬伤，但首页 TTFB 1.3–2.5s、HTML 54KB 偏重，可优化。

---

## 3. 优化方案（按优先级）

### P0 — 直接作用于"已抓取未收录"，本轮就能改

| # | 改动 | 落点 | 为什么有效 |
| --- | --- | --- | --- |
| P0-1 | **给 Article schema 补 `image`**（用该文的 `hero.jpg`/OG 绝对地址） | `src/pages/reviews/[slug].astro` | 解锁图片富结果资格；Google 判定"内容质量"时富结果完整度是信号之一 |
| P0-2 | **修 `dateModified`**，新增 frontmatter `updated` 字段；没有则回退文件 mtime | `src/content/config.ts` + `[slug].astro` + `scripts/generate-sitemap.js` | 全站 44 篇都在说"从未更新"，这是可被机器识别的不准确 |
| P0-3 | **加评测之间的正文内链**（每篇底部 4–6 篇同品类相关评测 + 正文内文提到时互链） | `[slug].astro` 新增组件 | 打破单层扇形结构；直接解决"已发现未抓取"的 21 个 URL 和新文章进不了索引的问题 |
| P0-4 | **把 8 个分类页写进 sitemap** | `scripts/generate-sitemap.js` | 分类页是天然枢纽，能把内链权重和抓取深度同时提上来 |
| P0-5 | **`<img>` 补 `width`/`height`/`loading="lazy"`/`decoding="async"`**，首图 `fetchpriority="high"` + `<link rel="preload">` | `src/components/` 图片渲染处 | 降 CLS、提 LCP；页面体验是"已抓取未收录"的常见伴随因素 |
| P0-6 | **标题压到 ≤ 60 字符、摘要压到 70–160 字符** | 44 篇 frontmatter `title`/`summary` | 现在 44/44 标题超长，SERP 里会被截断，关键词被稀释 |
| P0-7 | **补 `/reviews/` 评测总索引页**（或让它 301 到 `/categories/reviews/`） | `src/pages/reviews/index.astro` | GSC 里 4 个 404 的来源之一 |

### P1 — 提升单页质量与实体识别

| # | 改动 | 落点 |
| --- | --- | --- |
| P1-1 | 加 `Product` + `ItemList` schema（每个推荐位一个 `Product`，带 `brand`/`name`/`description`/`image`/`aggregateRating` + `review`） | `[slug].astro` |
| P1-2 | 把 `/authors/` 做成真正的作者档案页：每人独立 URL（如 `/authors/ryan-mitchell/`）、头像、简介、署名文章列表、`Person` schema | `src/pages/authors.astro` + `src/pages/authors/[slug].astro` |
| P1-3 | `publisher.logo` 换成 ≥512×512 的 PNG/JPG | `src/layouts/BaseLayout.astro` |
| P1-4 | 图片走 `<picture>` + `srcset`（移动端给 50% 宽度档） | 图片组件 |
| P1-5 | 首页/分类页 HTML 瘦身（54KB → 目标 < 30KB），首图与 12 篇最新卡片优先，其余懒加载 | `src/pages/index.astro` |

### P2 — 索引之外的搜索流量增量

| # | 动作 |
| --- | --- |
| P2-1 | **主动请求编入索引**：改完后在 GSC「网址检查」对首页 + 分类页 + 核心评测逐个点「请求编入索引」 |
| P2-2 | **重新提交 sitemap**（`/sitemap.xml` 已提交过，刷新 lastmod 即可让 Google 重读） |
| P2-3 | **建同主题内容集群**：现有 `best-gaming-chairs-*` 已有 8 篇雏形，把它们串成 pillar + cluster，并给每篇补「本文方法」「如何选」「常见问题」三个固定 H2 段 |
| P2-4 | 补 Bing Webmaster Tools（导入 GSC 同一 URL 前缀属性）与 Google Analytics 4，做流量基线 |
| P2-5 | **争取站外信号**：联盟网络的品牌方合作页、行业媒体引用——这是新站权重爬升的主路径，on-page 优化只能放大它的效果 |
| P2-6 | 补 `FAQPage` / `HowTo` 结构化（"如何选咖啡机""容差该看什么"这类问题），拿长尾问答流量 |

---

## 4. 遗留 8 篇遗留评测与本次索引问题的交叉影响

遗留的 8 篇旧文（`best-air-fryer-toaster-oven-combos-2026` 等）目前同时是**索引问题**和**内容质量问题**的重灾区：

| 问题 | 对索引的影响 |
| --- | --- |
| 顶部速览表 + 7–8 行比较表 + 6 段 "VS" 对比 | 典型"低增量联盟内容"特征，正是被判"已抓取未收录"的典型素材 |
| 含价格、`$`、竞品品牌名对比 | 同上；且站点的编辑独立性叙事会自相矛盾 |
| 8 组 hero/pick-1 同字节重复 + 跨文章重复图 | 重复内容信号，直接压制收录 |
| 型号写错（DCC-1200 vs DCC-3200、CE251、ICT-60P1 单灶/双灶、K-Duo 代次） | 事实错误会被判低质量，且影响 E-E-A-T |

**结论：遗留 8 篇的修复不是孤立的"内容任务"，它同时是本次索引问题的 P0 内容侧抓手。** 修完之后应优先对这几篇 + 全部分类页发起"请求编入索引"。

---

## 5. 需要你手动确认/操作的部分

| 事项 | 说明 |
| --- | --- |
| GSC 子原因 | 自动化无法点开「已抓取 - 尚未编入索引」的明细抽屉（被模态层挡住）。请在浏览器手动打开：GSC → 编制索引 → 已抓取-尚未编入索引，看子项是"重复的规范网址""稀薄内容"还是"抓取异常"。这一步会决定 30 个 URL 的具体修法 |
| 效果报告 | Search Analytics 页太重，自动化读取超时。请手动打开看**曝光量、查询词、页面**三个维度，能直接指出下一批该写什么词 |
| 域名属性 | 建议在 GSC 里补一个 `sc-domain:sourcedreviews.com` 域名属性（当前只有 URL 前缀属性，www 变体不在覆盖范围） |
| 提交抓取验证 | 修完后可在 GSC「网址检查」用"测试实时网址"验证单页 |

---

## 6. 一句话结论

**不是站点有技术故障（200、canonical、robots、sitemap、JSON-LD 都在），而是"内容价值 + 内部链接 + 实体信号"三件事没到位，叠加新站权重低导致抓取预算极小。** 优先级最高的动作是：修 8 篇遗留评测 → 补评测间内链与 8 个分类页 sitemap → 补 Article.image 与准确的 dateModified → 图片补尺寸与懒加载 → 主动请求编入索引。
