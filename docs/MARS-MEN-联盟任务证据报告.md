# MARS MEN 联盟任务证据报告

生成时间：2026-12-31（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：一篇合并评测（同一产品两个包装 SKU：150 Caps / 150 Caps + Travel Tin），文章内两条单品 CTA。本轮未提供品牌页链接，因此没有品牌页 CTA，品牌页也未单独成文。

---

## 1. 两条 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

| 短链 | ASIN | 确认身份（抓取时） |
|---|---|---|
| `5kjpxfwsqtqx521r` | `B0DFR883P7` | MARS MEN Testosterone Booster for Men — Natural Supplement Premium Tongkat Ali, Fenugreek, Shilajit & Boron … 30 Servings (150 Caps)；Package Size Name: `150 Caps` |
| `6wxmdct68hzr88yp` | `B0GSCM4RSF` | 同一标题（无 `(150 Caps)` 后缀）… 30 Servings；Package Size Name: `150 Caps + Travel Tin`；Item Shape: `Tube + Travel` |

**分组**：两条链接为同一产品、两个包装（同品牌 MARS MEN / 同厂商 Mars Health Inc / 同配方 8 种成分 / 同为 150 粒 30 份），按「同一产品不同 SKU → 一篇文章」处理：`mars-men-testosterone-booster-review`，正文内两条 CTA 分别对应两个包装。

两个 listing 抓取时均为 **4.0★ / 988 条评级**（共用同一评级池）；均带 Amazon's Choice 徽标（仅记证据，正文不写）；One-time `$99.00` / Subscribe & Save `$79.20`（仅记证据，正文不写）；Sold by MarsMen and ships from Amazon Fulfillment。

其余差异字段（正文「The two packagings」节引用）：
- 150 Caps：Package Dimensions 5.63 × 2.64 × 2.6 in，Item Weight 6.8 oz，Date First Available February 7, 2026，`700+ bought in past week`
- 150 Caps + Travel Tin：Package Dimensions 8.82 × 6.26 × 3.82 in，Item Weight 字段 0.634 oz（与瓶装 6.8 oz 明显对不上，正文以「疑似数据笔误、下单前核实」口径写入），Date First Available April 1, 2026，`1K+ bought in past week`
- 两 listing 的 Options Available 均列出 `150 Caps` 与 `150 Caps + Travel Tin`

---

## 2. 文章与 CTA（构建产物实测）

```
mars-men-testosterone-booster-review
  1. https://pwiz.co/go/5kjpxfwsqtqx521r   ← MARS MEN Testosterone Booster (150 Caps)
  2. https://pwiz.co/go/6wxmdct68hzr88yp   ← MARS MEN Testosterone Booster (150 Caps + Travel Tin)
```

- 第一个 CTA 为单品推广链接（150 Caps），第二个为同产品另一包装的单品链接；无品牌页链接。
- 产物校验：`<a class="cta">` 共 2 个，href 与用户短链逐字节一致；每个 CTA 后紧跟 `cta-note`（「Prices and availability change daily on Amazon…」）。
- href md5：150 Caps = `03e0c334af3dc8b0b78d53d072c0bee7`；150 Caps + Travel Tin = `dbcb53b55a57923abed355c77d38159f`。
- CTA 位置：CTA-1 在视频 1 之后（60.1%），CTA-2 在「The two packagings…」节末（68.5%），二者之间 8.4%。

---

## 3. 零价格 / 零 ASIN 与构建产物 QA

| 检查项 | 结果 |
|---|---|
| `$` | 0 |
| `£` | 0 |
| `amazon.com` | 0 |
| `amzn.to` | 0 |
| ASIN 样式串（`B0…`） | 0 |
| `Amazon's Choice` | 0 |
| 库存 / 奖项话术（in stock / Best Seller 等） | 0 |
| `<a class="cta">` | 2 |
| `data-video-id`（yt-facade） | 2（`7tTZJSf6QFI`、`kbwYhUR99DU`） |
| 构建页大小 | 36,208 bytes |
| 正文长度（行扫描） | 17,324 chars |
| lead.jpg 预加载 | 有（页面内 3 处引用） |
| og:image | https://sourcedreviews.com/og/mars-men-testosterone-booster-review.png |
| `## One thing to confirm before you buy` | 有 |
| `## Sources cited in this article` | 有（访问时间 2026 年 12 月） |
| 无上手实测声明 | 有（"We have not taken it, and we are not a doctor."） |
| affiliate 披露段 | 模板自动渲染，正文未重复 |

价格、ASIN、徽标仅记录在证据文件，不进入发布 HTML。

---

## 4. 视频（一篇文章 2 条，均为同款第三方评测）

| 视频 ID | 频道 | 标题与时长 | 核对要点 |
|---|---|---|---|
| `7tTZJSf6QFI` | Dr. Brian Yeung, ND（`youtube.com/@BrianYeungND`） | "Mars Men Review: A Doctor's Honest Opinion" — **8:35**，96,686 次观看，2025-12-18 发布 | 9 个章节：Intro 0:00 / Tongkat Ali 0:20 / Fenugreek 1:20 / Taurine 2:12 / Shilajit 3:02 / Vitamin D, Vitamin K, zinc, and boron 5:31 / Is Mars Men Effective? 6:51 / Is Mars Men Worth It? 7:11 / Overall Rating 7:29；描述注明 "No AI was used during the production of this video." |
| `kbwYhUR99DU` | Dr. Travis Owens（`youtube.com/@DrTravisOwens`） | "Mars Men Review: Is It Worth Your Money or Not?" — **7:17**，198,230 次观看，2025-06-22 首播 | 10 个章节：Introduction to Mars Men / Analyzing Tongkat Ali / The role of Zinc / Vitamins K1 and K2 / Fenugreek risks and benefits / Evaluating Shilajit / Taurine for sexual health / Vitamin D and Testosterone / Boron efficacy / Final verdict and advice |

- 频道与标题：YouTube oembed 接口核对（author_name / author_url）。
- **时长**：YouTube 搜索结果页 `lengthText` 核对（8:35 / 7:17）。注：watch 页 `lengthInSeconds` 抓取会串到推荐栏条目（本次首次抓到 1604 s 的错值），未采用。
- 缩略图本地化 `video-1.jpg` / `video-2.jpg`（1280×720，来自 `i.ytimg.com/vi/<id>/maxresdefault.jpg`）；播放器为本地 `yt-facade` 门面，不点播不加载 YouTube iframe。
- 两条均为对应产品的独立第三方评测，未超过 2 条上限。

---

## 5. 图片分配与图文匹配

目录：`public/images/reviews/mars-men-testosterone-booster-review/`（8 个文件）

| 文件 | 来源（`.scratch/b34/`） | 内容（与相邻正文对应） |
|---|---|---|
| hero.jpg | `img-std/71oJKluXN5L._AC_SX679_.jpg`（679×1507）经 `imagekit.composite` 合成 1600×900 | 原始主图（标准瓶装） |
| lead.jpg | hero.jpg 再合成，1600×900，q86 | 文章头图 / 卡片 / 预加载 |
| pick-1.jpg | `img-std/8f43c4ab-…1464_600…png` | "8 POTENT INGREDIENTS PACKED INTO ONE DAILY MALE VITALITY SUPPLEMENT"：首行 4 张成分卡（Tongkat Ali 400 mg / Shilajit 400 mg / Fenugreek 675 mg / Boron 4 mg）+ 第二行剂量徽标 4000 IU / 100 mcg / 30 mg / 675 mg → 对应「The eight ingredients」节 |
| pick-2.jpg | `img-std/a9d519a2-…1464_600…png` | 下排 4 张卡（Vitamin D / K1 & K2 / Zinc / Taurine）+ "US VS. THEM" 表头（MARS MEN / TRT / OTHER T BOOSTERS，3rd Party Lab Tested、Clinically-Dosed Ingredients 两行） → 对应「What the brand's comparison panel claims」节 |
| pick-3.jpg | `img-std/97299f95-…1464_600…png` | 对比表末两行（8 Clinically-Studied Ingredients / Designed for Natural Support）+ "429,576+ VITALIZED MEN" → 对应「The number under the table」节 |
| pick-4.jpg | `img-std/e6bebf90-…1464_600…png` | "WHAT A HEALTHY TESTOSTERONE BALANCE ACTUALLY FEELS LIKE" 六格（Energy & Stamina / Stronger Workouts / Sharper Focus / Revived Libido / Better Recovery / Lean Muscle Gains）→ 对应「What the brand says a healthy balance feels like」节 |
| video-1.jpg | `thumbs/7tTZJSf6QFI.jpg`（1280×720） | 本地缩略图 |
| video-2.jpg | `thumbs/kbwYhUR99DU.jpg`（1280×720） | 本地缩略图 |

**未使用（已在 `.scratch/b34/` 内逐张打开核对后排除）**：
- `6050ebb9`（"Why most men don't feel like themselves anymore" 1980→2026 曲线）与 `9f4ce0e4`（"It Shows Up As…" 症状清单）—— 因 6 张配图时中间段间距不足 6%，改为正文纯文字描述，不再配图。
- `6ab3fa10`（"THE MOST POTENT & NATURAL TESTOSTERONE STACK ON EARTH" 口号横幅）、`2126ea40`（品牌人物横幅）—— 纯口号/无产品特写的品牌横幅。
- 页面装饰：Prime logo png、TNFL gif、svg、sns-cart-icon、grey-pixel、manifest json。
- 第三方产品与用户晒单：Dose、Resilia Aged Garlic、Menerals（frequently bought together 第三方）、342×193 的两张用户晒单图（分辨率过低）。
- 旅行铁盒 listing 的主图 `71cPJ7wRfOL._AC_SX679_.jpg`（679×1549）与标准瓶装为同一张瓶身照（图片集不含铁盒实物图），未重复入稿；正文提醒「图集不展示铁盒本体」。

---

## 6. 媒体分布（正文行扫描，占全文百分比）

```
mars-men-testosterone-booster-review   17,324 chars   9 媒体（lead + 4 pick + 2 video + 2 CTA）
  位置: 3.3 / 17.4 / 27.6 / 33.8 / 40.1 / 53.5 / 60.1 / 68.5 / 79.9
  gaps: 14.1 / 10.2 / 6.1 / 6.3 / 13.5 / 6.5 / 8.4 / 11.5  → 全部 > 6%，最小 6.1%
```

校准记录：初稿 6 张 pick + 2 视频 + 2 CTA（11 媒体）时最小间距 3.7%（多张 A+ 图集中在成分/对比两节）；删到 4 张 pick（pick-1 剂量、pick-2 对比表、pick-3 429,576+、pick-4 体感六格），并在「The number under the table」节补写一段实质内容（说明对比表两行 claims 无出处、剂量表才是可核对项）后，最小间距 6.1%、全部 > 6%。

---

## 7. 事实要点与合规写法

- 评级：两个 listing 均为 **4.0★ / 988 条**（抓取时），正文写明「the same rating pool is shown on each」。主题计数如实列入：Effectiveness 155（69+/86−）、Energy levels 26（19+/7−）、Value for money 56（9+/47−）、Taste 9（5−）、"Do not use" 10（8−）；正文不回避负面（「rating summary's positive theme is energy; its complaint is price」）。
- 成分与剂量（品牌 A+ 面板）：Tongkat Ali 400 mg、Shilajit 400 mg、Fenugreek 675 mg、Boron 4 mg、Vitamin D 4000 IU、Vitamin K1 & K2 100 mcg、Zinc 30 mg、Taurine 675 mg；每条附带面板原文 claim 行，正文全部标注为品牌自己的话。
- 品牌宣称（US vs. THEM 对比表、429,576+ VITALIZED MEN、1980 年至今每年约 1% 下降的曲线、"It Shows Up As…" 症状清单、Mars Men Promise 90 天）均以「品牌自己的面板 / 未经独立验证的宣称」口径引用，不背书。
- 正文点出品牌对比表把补充剂与 TRT（处方治疗）并列的不对等；点出 429,576+ 无日期无出处；点出 0.634 oz 重量字段与 6.8 oz 对不上，提醒下单前核实包装。
- 开头有 "We have not taken it, and we are not a doctor… not a hands-on test and not medical advice."；未用「Our score」。
- 未使用 `## Who should skip it`，统一 `## One thing to confirm before you buy`。
- `## Sources cited in this article`：两个 listing + 品牌图片 + 两条 YouTube 视频（accessed December 2026）。

---

## 8. 构建与部署

```
npm run build → 成功（dist/reviews 64 → 65 个目录，含新增 1 篇）
/reviews/mars-men-testosterone-booster-review/index.html  36,208 bytes
public/sitemap.xml → <loc> 81 → 82（新增 mars-men 一条，lastmod 2026-12-31）
generate-og-images.py → 64 张 OG（原 63）+ og-default.png；仅保留新增的 mars-men 卡片
```

改动文件：
- `src/content/reviews/mars-men-testosterone-booster-review.md`（新增）
- `public/images/reviews/mars-men-testosterone-booster-review/`（8 个文件：hero, lead, pick-1..4, video-1, video-2）
- `public/og/mars-men-testosterone-booster-review.png`（新增）
- `src/data/articleImages.ts`（新增 1 条 slug → 图片目录映射）
- `public/sitemap.xml`、`src/data/image-dimensions.js`、`.astro/astro/content.d.ts`（构建自动更新）

全局脚本顺带重生成的无关 OG（3 Resilia + 3 Seed）已回滚，未提交。

---

## 9. 部署复核（2026-12-31，commit `7f2ee99` 推送后）

| 检查项 | 结果 |
|---|---|
| 生产页 `https://sourcedreviews.com/reviews/mars-men-testosterone-booster-review/` | HTTP 200（Cloudflare 传播约 1 分钟后生效；前 4 次轮询为 404，第 5 次 200） |
| 线上 HTML 字节数 | 36,554 bytes |
| 线上 HTML 内 `pwiz.co/go/` 链接 | 2 条：`5kjpxfwsqtqx521r`、`6wxmdct68hzr88yp`，与提交的短链逐字节一致 |
| 线上 HTML `yt-facade` / `data-video-id` | 2 / `7tTZJSf6QFI`、`kbwYhUR99DU` |
| 线上 HTML 零泄漏（`$`、`£`、`amazon.com`、`amzn.to`、ASIN 正则、`Amazon's Choice`、`in stock`） | 全部 0 |
| 线上 `og:image` | `https://sourcedreviews.com/og/mars-men-testosterone-booster-review.png`（HTTP 200） |
| 线上 lead 图 | `https://sourcedreviews.com/images/reviews/mars-men-testosterone-booster-review/lead.jpg`（HTTP 200） |
| 线上 `sitemap.xml` | 含本页 `<loc>`，总数 82 条 |
| 线上 `<h1>` | MARS MEN Testosterone Booster Review: 8 Ingredients, 150 Capsules and a Travel Tin Version |

推送：`git push origin main` → `fd6c848..7f2ee99`。
