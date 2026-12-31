# Trtl 联盟任务证据报告

生成时间：2026-12-31（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：一篇单品评测（Trtl Pillow 颈托旅行枕，Black），一条单品 CTA。本轮只提供一个 pwiz.co 链接，没有品牌页链接，因此只有单品 CTA，品牌页未成文。

---

## 1. pwiz.co 短链的跳转映射（发布前核验，仅作证据）

| 短链 | ASIN | 确认身份（抓取时） |
|---|---|---|
| `g63sr6hs5skvycxm` | `B00LB7REBE` | Trtl Pillow Scientifically Proven Neck Support Travel Pillow, Black \| Lightweight & machine washable, ergonomic design, cars, trains, & airplane travel essentials, skin-friendly fleece |

- 302 跳转：`https://amazon.com/dp/B00LB7REBE?maas=…&tag=maas&aa_campaignid=wyrd_b60e0d451d5e822_5&aa_adgroupid=…&aa_creativeid=…`
- 抓取时：**3.8★ / 37,975 条评级**；`600+ bought in past week`；`$59.99`（仅证据，正文不写）；Sold by Trtl and ships from Amazon Fulfillment；In Stock。
- 字段：Brand Trtl；Special Feature Lightweight, Portable, Washable；Color Black；Size Adult；Fill Material Foam。
- Colour 选项：Black / Coral / Grey / Red（本轮只给 Black 的链接，正文仅在文案里提到其他三色可选）。
- 规格要点：4.5 oz；含 travel bag；可机洗（拆出内部支撑后放洗衣机，冷水程序，晾干）；hook-and-loop 搭扣；建议的戴法是把内支撑贴在颈侧或下巴下方，绕颈固定后调整松紧；官方 Q&A 说明它会与 bulky 罩耳式耳机相碰，入耳式与细框款可用；官方称与 U 型枕的区别是「support-first design」。
- 产品描述代码：TRT-PILLOW-EBCP01 / TPO / Travel Pillow Original。

**分类**：Home & Garden（站点没有 Travel 分类；pillow 归家居家纺类，与 CYMULA 床垫等家居件的归类先例一致）。

---

## 2. 文章与 CTA（构建产物实测）

```
trtl-pillow-review
  1. https://pwiz.co/go/g63sr6hs5skvycxm   ← Trtl Pillow Neck Support Travel Pillow (Black)
```

- 产物校验：`<a class="cta">` 共 1 个，href 与用户短链逐字节一致；后紧跟 `cta-note`（「Prices and availability change daily on Amazon…」）。
- href md5：`a06cce17689d9c78a76fabbbf76e35be`。
- CTA 位置：正文 90.6%（在「One thing to confirm before you buy」之后、「The bottom line」之前）。

---

## 3. 零价格 / 零 ASIN 与构建产物 QA

| 检查项 | 结果 |
|---|---|
| `$` / `£` | 0 / 0 |
| `amazon.com` / `amzn.to` | 0 / 0 |
| ASIN 样式串（`B0…`） | 0 |
| `Amazon's Choice` | 0 |
| 库存 / 奖项话术（in stock / Best Seller 等） | 0 |
| `<a class="cta">` | 1 |
| `data-video-id`（yt-facade） | 2（`gUDzma5BOk0`、`f3mHIytBmZk`） |
| 构建页大小 | 32,113 bytes |
| 正文长度（行扫描） | 13,842 chars |
| lead.jpg 引用 | 3 处（页面内），预加载正常 |
| og:image | https://sourcedreviews.com/og/trtl-pillow-review.png |
| `## One thing to confirm before you buy` | 有 |
| `## Sources cited in this article` | 有（访问时间 2026 年 12 月） |
| 无上手实测声明 | 有（"We have not used it."） |
| affiliate 披露段 | 模板自动渲染，正文未重复 |

价格、ASIN 仅记录在证据文件，不进入发布 HTML。

---

## 4. 视频（一篇文章 2 条，均为同款第三方评测）

| 视频 ID | 频道 | 标题与时长 | 核对要点 |
|---|---|---|---|
| `gUDzma5BOk0` | Freakin' Reviews（`youtube.com/@Freakinreviews`） | "✈️ TRTL Travel Pillow Review: Is it Better Than the Rest?" — **8:22**，317,403 次观看，2022-12-14 发布 | 9 个章节：Intro / Unboxing / First Use / Using on a Plane / Observations / Using on a Layover / More Uses / Final Thoughts / Scenes of Hawaii；描述称把枕头带到 Kona, Hawaii 试用 |
| `f3mHIytBmZk` | PhysicalTherapyKS（`youtube.com/@PhysicalTherapyKS`） | "TRTL Travel Pillow Review by a Physical Therapist" — **2:59**，99,105 次观看，2023-05-22 发布 | 无章节；描述带 #travelpillow #trtl #physicaltherapy #neckpillow 标签并链接到其诊所站点 |

- 频道与标题：YouTube oembed 接口核对（author_name / author_url）。
- 时长：YouTube 搜索结果页 `lengthText` 核对（8:22 / 2:59）。
- 缩略图本地化 `video-1.jpg` / `video-2.jpg`（1280×720，来自 `i.ytimg.com/vi/<id>/maxresdefault.jpg`）；播放器为本地 `yt-facade` 门面，不点播不加载 YouTube iframe。
- 两条均为对应产品的独立第三方评测，未超过 2 条上限。

---

## 5. 图片分配与图文匹配

目录：`public/images/reviews/trtl-pillow-review/`（8 个文件）

| 文件 | 来源（`.scratch/b35/`） | 内容（与相邻正文对应） |
|---|---|---|
| hero.jpg | `61OPwdi31HL.jpg`（2000×2000 主图，官网 listing 主图）经 `imagekit.composite` 合成 1600×900 | 原始主图（黑色 trtl 枕 + 收纳袋 + 红色缎带） |
| lead.jpg | hero.jpg 再合成，1600×900，studio sweep，q86 | 文章头图 / 卡片 / 预加载 |
| pick-1.jpg | `img/dbf2c330-…1464_600…jpg` | "THE SUPPORT BEHIND THE COMFORT"：内支撑线稿、佩戴示意、fleece 面料三圆图 →「The support behind the comfort」节 |
| pick-2.jpg | `img/0ff6fa02-…1464_600…jpg` | "FIRST CLASS COMFORT WHEREVER YOU'RE SITTING" 上半：Helps reduce head bobbing / Supports comfortable neck alignment →「What the comfort panel claims」节 |
| pick-3.jpg | `img/6de903f8-…1464_600…jpg` | 同面板下半：Cozy shoulder support for better sleep / Lightweight and compact + Lonely Planet、BuzzFeed、The Strategist、Business Insider、AFAR 五个媒体 logo → 同节 |
| pick-4.jpg | `img/ab93a6be-…1464_600…jpg` | "DIFFERENT FROM TRADITIONAL TRAVEL PILLOWS" — trtl 与两只 U 型枕对比，"Engineered for true alignment, without the bulk." →「Different from a traditional travel pillow」节 |
| video-1.jpg | `thumbs/gUDzma5BOk0.jpg`（1280×720） | 本地缩略图（男子在机场座椅上戴枕睡着，「NEXT-GEN TRAVEL PILLOW?」） |
| video-2.jpg | `thumbs/f3mHIytBmZk.jpg`（1280×720） | 本地缩略图（男子双手举起 trtl 枕） |

**未使用（已逐张打开核对后排除）**：Prime logo、TNFL gif、svg 图标、1×1 像素 gif；推荐位缩略图 342×193（其它品牌）；4 张 200×225 的 sku 色卡图（太小，且含 SMALL/REGULAR 字样）；417zBYSa8sL 500×500 四色拼图（分辨率偏低，且与 Black 链接不一致）。

---

## 6. 媒体分布（正文行扫描，占全文百分比）

```
trtl-pillow-review   13,842 chars   8 媒体（lead + 4 pick + 2 video + 1 CTA）
  位置: 4.2 / 20.9 / 29.6 / 36.9 / 44.5 / 54.9 / 75.3 / 90.6
  gaps: 16.7 / 8.7 / 7.3 / 7.6 / 10.4 / 20.4 / 15.3  → 全部 > 6%，最小 7.3%
```

校准记录：初稿两段低于 6%（pick-2→pick-3 为 4.2%、pick-3→pick-4 为 5.5%，因 comfort 面板上下两半相邻排布）。在「What the comfort panel claims」节补写两段实质内容（头晃/颈对齐两条 claim 的实际含义、四条 callout 的完整主张与 4.5 oz 重量）后拉到 7.3% / 7.6%，全篇最小 7.3%。

---

## 7. 事实要点与合规写法

- 评级：**3.8★ / 37,975 条**（抓取时）。主题计数如实列入：comfort 6791（4476+/2315−）、quality 5570（4255+/1315−）、portability 3665（3307+/358−）、support 3432（2490+/942−）、effectiveness 3150（2326+/824−）、value for money 1590（781+/809−）、warmth 1573（735+/838−）、neck support 1582（1153+/429−）；正文点出 portability 是最强项，comfort / value / warmth 三项分裂。
- 品牌宣称（"scientifically proven neck support"、"First class comfort" 四条 callout、"Different from traditional travel pillows" 对比、五家媒体 logo）均以「品牌自己的面板 / 品牌自己的对比」口径引用；正文写明「logo 是 placement，不是测试结果」。
- 正文还引用了 listing 的 Q&A：佩戴方法、可机洗（拆出内支撑）、与罩耳式耳机相碰、与 U 型枕的区别。
- 未使用 `Amazon's Choice`、价格、ASIN；无「Our score」。
- 开头有 "We have not used it." 明确声明无上手实测。
- 未使用 `## Who should skip it`，统一 `## One thing to confirm before you buy`。
- `## Sources cited in this article`：listing + 品牌图片 + 两条 YouTube 视频（accessed December 2026）。

---

## 8. 构建与部署

```
npm run build → 成功（dist/reviews 65 → 66 个目录，含新增 1 篇）
/reviews/trtl-pillow-review/index.html  32,113 bytes
public/sitemap.xml → <loc> 82 → 83（新增 trtl 一条）
generate-og-images.py → 65 张 OG（原 64）+ og-default.png；仅保留新增的 trtl 卡片
```

改动文件：
- `src/content/reviews/trtl-pillow-review.md`（新增）
- `public/images/reviews/trtl-pillow-review/`（8 个文件：hero, lead, pick-1..4, video-1, video-2）
- `public/og/trtl-pillow-review.png`（新增）
- `src/data/articleImages.ts`（新增 1 条 slug → 图片目录映射）
- `public/sitemap.xml`、`src/data/image-dimensions.js`、`.astro/astro/content.d.ts`（构建自动更新）

全局脚本顺带重生成的无关 OG（3 Resilia + 3 Seed）已回滚，未提交。

---

## 9. 部署复核（2026-12-31，commit `18292bc` 推送后）

| 检查项 | 结果 |
|---|---|
| 生产页 `https://sourcedreviews.com/reviews/trtl-pillow-review/` | HTTP 200（Cloudflare 传播约 1 分钟；前 4 次轮询 404，第 5 次 200） |
| 线上 HTML 字节数 | 32,139 bytes |
| 线上 HTML 内 `pwiz.co/go/` 链接 | 1 条：`g63sr6hs5skvycxm`，与提交的短链逐字节一致 |
| 线上 HTML `yt-facade` / `data-video-id` | 2 / `gUDzma5BOk0`、`f3mHIytBmZk` |
| 线上 HTML 零泄漏（`$`、`£`、`amazon.com`、`amzn.to`、ASIN 正则、`Amazon's Choice`、`in stock`） | 全部 0 |
| 线上 `og:image` | `https://sourcedreviews.com/og/trtl-pillow-review.png`（HTTP 200） |
| 线上 lead 图 | `https://sourcedreviews.com/images/reviews/trtl-pillow-review/lead.jpg`（HTTP 200） |
| 线上 `sitemap.xml` | 含本页 `<loc>`，总数 83 条 |
| 线上 `<h1>` | Trtl Pillow Review: A Wrap-Around Travel Neck Pillow With an Internal Support |

推送：`git push origin main` → `c0a4c17..18292bc`。
