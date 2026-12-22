# Dupray 联盟任务证据报告

生成时间：2026-12-22（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（Dupray Neat Steam Cleaner / Dupray Neat Plus Steam Cleaner），每篇覆盖同一产品的两个 SKU（Essential Pack 与 Storage Bag 套装），CTA 各 2 个。

---

## 1. 四个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

四条均为 Amazon 单品页（`/dp/`），同属一个 campaign（`campaignid=Dupray4b4ed87a`），没有品牌页链接，因此本轮只有单品 CTA。

| 短链 | ASIN | 确认身份 | 评级（抓取时） |
|---|---|---|---|
| `c686y1p81gtbqddy` | `B07C44DM6D` | Dupray Neat Steam Cleaner（Essential Pack） | 4.4★ / 23,991 条评级 |
| `5vxxra0sah78j9zm` | `B0DWZF3G27` | Dupray Neat Steam Cleaner + Awesome Bag（18 件配件） | 4.4★ / 84 条评级 |
| `m30jv9fxv38rd0wb` | `B0D43LXVCR` | Dupray Neat Plus Steam Cleaner（Essential Pack） | 4.5★ / 474 条评级 |
| `fbc1k1r1zm9c6564` | `B0FN4TXMGK` | Dupray Neat Plus Steam Cleaner + Storage Bag（18 件配件） | 4.2★ / 71 条评级 |

分组依据：按产品分类 → 两个型号（Neat / Neat Plus）→ 每个型号的两个 SKU 写进同一篇文章；Neat 与 Neat Plus 各一篇。

---

## 2. 两篇文章与 CTA（构建产物实测）

```
dupray-neat-steam-cleaner-review   （Neat，2 个 SKU）
  1. https://pwiz.co/go/c686y1p81gtbqddy   ← Neat Essential Pack
  2. https://pwiz.co/go/5vxxra0sah78j9zm   ← Neat + Awesome Bag

dupray-neat-plus-steam-cleaner-review   （Neat Plus，2 个 SKU）
  1. https://pwiz.co/go/m30jv9fxv38rd0wb   ← Neat Plus Essential Pack
  2. https://pwiz.co/go/fbc1k1r1zm9c6564   ← Neat Plus + Storage Bag
```

产物校验：每页 `<a class="cta">` 各 2 个，href 与对应短链逐字节一致（md5 核对），没有额外 pwiz 变体；「Essential Pack」CTA 在前（下单配置的默认推荐），「Storage Bag 套装」CTA 在其后紧随套装段落。本轮未提供品牌页，品牌页也未单独成文。

---

## 3. 零价格 / 零 ASIN 与构建产物 QA

| 检查项 | Neat | Neat Plus |
|---|---|---|
| `$` | 0 | 0 |
| `£` | 0 | 0 |
| `amazon.com` | 0 | 0 |
| ASIN 样式串（`B0…`） | 0 | 0 |
| 库存/奖项话术 | 0 | 0 |
| affiliate 披露段 | 自动渲染（不重复写） | 自动渲染（不重复写） |
| `<a class="cta">` | 2 | 2 |
| `data-video-id` | 2 | 2 |
| 构建页大小 | 34,683 bytes | 33,555 bytes |
| 正文长度（行扫描） | 16,786 chars | 15,886 chars |

视频标题里的价格符号已剥离：Highlands Auto Detailing 的原标题 "BEST Steam Cleaner for Cars - Under $250 (Dupray Neat Plus)" 在 `data-video-title` 与正文中写作 "…Under 250…"，并在正文里说明「标题里写了一个价格档」。

---

## 4. 视频（每篇 2 条，均为同款第三方评测）

| 文章 | 视频 | 频道 | 内容 |
|---|---|---|---|
| Neat | `ns-v60_7fGE` | Actually Helpful Reviews | "Dupray Neat Steam Cleaner Review – Pros, Cons & Real Examples" — 10 章：Introduction / Design and features / Kitchen cleaning / Bathroom cleaning / Glass and mirror care / Floor cleaning attachment / Detail cleaning and power / Performance and capacity / Usability and extensions / Final verdict |
| Neat | `aexiV1lOFQY` | Field of Focus | "Can Steam Really Kill Bacteria? - I Tested the Dupray Neat Steam Cleaner" — 12 章：Intro / Cost / Unboxing / Bacterial Removal Directions / Unboxing Continued / Go over the Manual / How I bacteria test / Testing Footage / Results / Overall Pros/cons / DAMAGE to my couch / Other areas in my home |
| Neat Plus | `WKaw9PCUGZg` | Highlands Auto Detailing | "BEST Steam Cleaner for Cars - Under $250 (Dupray Neat Plus)" — 7 章：Introduction to steamer / Features and design / Included attachments / Performance and heat test / Dual tank system / Car detailing demonstration / Storage and final thoughts；对比 Vapor Clean Pro6 Duo |
| Neat Plus | `_U7YZY94QOs` | Inside Out Electronics | "Dupray Neat Plus Steamer. Unboxing and Test" — 9 章：Introduction to Dupray / Unboxing the cleaner / Closer look at components / Reviewing accessories / Setup and filling water / Initial steam test / Grout cleaning demonstration / Results and final thoughts / Packing up and closing |

均未超过 2 条上限；标题、频道与视频页一致（oembed + watch 页核对）。缩略图本地化（1200×720），播放器为本地 facade（`yt-facade`），不点播不加载 YouTube iframe。

---

## 5. 图片分配与图文匹配

### Neat（`public/images/reviews/dupray-neat-steam-cleaner-review/`）

| 文件 | 来源（`.scratch/b32/`） | 内容 |
|---|---|---|
| hero.jpg / lead.jpg | `img-neat-essential/71d8FweVvqL._AC_SX679_.jpg`（679×644） | 1600×900 合成主图 |
| pick-1.jpg | `img-neat-essential/3e1fdb7b-…CR0_0_1464_600….jpg` | "17 premium accessories" 配件清单面板 |
| pick-2.jpg | `img-neat-essential/4ad0d619-…CR0_0_1464_600….jpg` | "Neat Steam Cleaner vs Other steam cleaners" 对比面板 |
| pick-3.jpg | `img-neat-essential/4b6e538d-…362_453….jpg` | 沙发场景（手持喷头清洁布艺沙发） |
| pick-4.jpg | `img-neat-bag/71nVIQu4cRL._AC_SX679_.jpg` | 主机 + Awesome Bag + 配件合照（bag 套装段） |
| video-1.jpg | `thumbs/ns-v60_7fGE.jpg` | 本地缩略图 |
| video-2.jpg | `thumbs/aexiV1lOFQY.jpg` | 本地缩略图 |

### Neat Plus（`public/images/reviews/dupray-neat-plus-steam-cleaner-review/`）

| 文件 | 来源（`.scratch/b32/`） | 内容 |
|---|---|---|
| hero.jpg / lead.jpg | `img-neatplus-essential/81H85DfoCAL._AC_SX679_.jpg`（679×689） | 1600×900 合成主图 |
| pick-1.jpg | `img-neatplus-essential/41MPPSL4L8L._AC_.jpg` | 主机 + 全套配件平铺 |
| pick-2.jpg | `img-neatplus-essential/bc58360c-…CR0_0_1464_600….jpg` | "Neat PLUS Steam Cleaner vs Other steam cleaners" 对比面板 |
| pick-3.jpg | `img-neat-bag/4aab89af-…CR0_0_1464_600….jpg` | "A Neat Fit" 收纳包内部布局（标注兼容 Neat / Neat Plus） |
| pick-4.jpg | `img-neatplus-bag/71P01QcOM4L._AC_SX679_.jpg` | 主机 + Storage Bag 合照（bag 套装段） |
| video-1.jpg | `thumbs/WKaw9PCUGZg.jpg` | 本地缩略图 |
| video-2.jpg | `thumbs/_U7YZY94QOs.jpg` | 本地缩略图 |

选图排除：无产品的生活场景横幅、纯文字品牌口号图、别款产品图、第三方配件列表（如 LOVECO）。

### 媒体分布（正文行扫描，占全文百分比）

```
dupray-neat-steam-cleaner-review        16,786 chars  9 媒体（lead + 4 pick + 2 video + 2 CTA）
  gaps: 16.1 / 12.7 / 6.5 / 11.2 / 7.3 / 15.0 / 6.2 / 6.5  → 全部 > 6%

dupray-neat-plus-steam-cleaner-review   15,886 chars  9 媒体（lead + 4 pick + 2 video + 2 CTA）
  gaps: 22.6 / 8.5 / 6.7 / 16.4 / 9.1 / 6.4 / 6.4 / 6.0  → 全部 > 6%
```

校准过程：Neat Plus 初稿尾部三段间隔只有 4.9 / 3.4 / 3.3%，通过补写「套装清单」「A Neat Fit 面板细节」「两个 listing 评级池不同」等正文段落拉开；两篇各删掉一张末段候选图（`A Neat Fit` / `17+Bag`）避免堆图。

---

## 6. 事实要点与合规写法

- Neat：8 分钟预热、50 分钟续航、17 件配件（含包 18 件）、275°F / 135°C；品牌对比表里 "refill during use" 一行为空（Neat 不支持边用边加水）。
- Neat Plus：品牌宣称 90 秒出蒸汽，但对比面板写 1–2 分钟——正文如实点出这个口径差；支持边用边加水、1600 W、2 年有限保修。
- 两个型号的「有包」listing 评级数（84 / 71）远小于无包版（23,991 / 474），正文明确提醒这是两个独立评级池、不是同一批评价。
- 品牌对比面板的另一列是泛化的「其他蒸汽清洁机」而非具名对手，正文按「有待自行核验的宣称」处理。
- 每篇开头均有「We have not used it」明确声明无上手实测。
- 未使用 `## Who should skip it`，统一为 `## One thing to confirm before you buy`。
- 均含 `## Sources cited in this article`（访问时间 2026 年 12 月）。

---

## 7. 构建与部署

```
npm run build → 成功（84 页）
/reviews/dupray-neat-steam-cleaner-review/index.html      34,683 bytes
/reviews/dupray-neat-plus-steam-cleaner-review/index.html 33,555 bytes
public/sitemap.xml  →  <loc> 从 77 增至 79
generate-og-images.py → 61 张 OG（原 59）+ og-default.png
```

改动文件：
- `src/content/reviews/dupray-neat-steam-cleaner-review.md`
- `src/content/reviews/dupray-neat-plus-steam-cleaner-review.md`
- `src/data/articleImages.ts`（新增两条 slug → 图片目录映射）
- `public/images/reviews/dupray-neat-steam-cleaner-review/`（8 个文件）
- `public/images/reviews/dupray-neat-plus-steam-cleaner-review/`（8 个文件）
- `public/og/dupray-neat-steam-cleaner-review.png`、`public/og/dupray-neat-plus-steam-cleaner-review.png`
- `public/sitemap.xml`、`src/data/image-dimensions.js`、`.astro/astro/content.d.ts`

全局脚本顺带重生成的 6 个无关 OG（3 Resilia + 3 Seed）已回滚，未提交。

提交：`c2dc47d Add Dupray Neat and Neat Plus steam cleaner reviews`（已 push `main`）。

上线后验证（Cloudflare 生效后）：两页 HTTP 200（34,492 / 33,387 bytes）；4 个 CTA 的 href 逐字节一致；`$` / `£` / `amazon.com` / ASIN 均为 0；每篇 2 个 `data-video-id`、0 个 youtube embed iframe；sitemap 线上 `<loc>` 为 79 条（含新增 2 条）。
