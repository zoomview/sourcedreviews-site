# REVO 联盟任务证据报告

生成时间：2026-12-19（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（REVO The Original 4-in-1 Smart Cup / REVO Genie Facial Massager）。

---

## 1. 两个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

两条均指向 Amazon 单品页（`/dp/`），没有 `stores/page/` 品牌页链接，因此本轮每篇只有 1 个 CTA，均为单品推广链接。

| 短链 | ASIN | 确认身份 |
|---|---|---|
| `724c92av0qgwycy7` | `B0B1LKZGRD` | REVO The Original 4-in-1 Smart Cup（吸、热、振动、红光四合一拔罐按摩器，黑色） |
| `ynr8c5qaqbx4dq69` | `B0DQX5DW4L` | REVO Genie Facial Massager（面颈两用，热+振动+红蓝绿三色光，米色） |

两款卖家均为 REVOMADIC。

---

## 2. 两篇文章与 CTA（构建产物实测）

```
revo-original-4-in-1-smart-cup-review
  1. https://pwiz.co/go/724c92av0qgwycy7     ← 单品（唯一 CTA）

revo-genie-facial-massager-review
  1. https://pwiz.co/go/ynr8c5qaqbx4dq69     ← 单品（唯一 CTA）
```

产物校验：两页 `<a class="cta">` 各 1 个，href 与对应短链单字不差；没有额外 pwiz 变体。本轮未提供品牌页，品牌页也未单独成文。

---

## 3. 零价格 / 零 ASIN 与构建产物 QA

| 检查项 | Smart Cup | Genie |
|---|---|---|
| `$` | 0 | 0 |
| `£` | 0 | 0 |
| `amazon.com` | 0 | 0 |
| ASIN 样式串 | 0 | 0 |
| 库存/奖项话术 | 0 | 0 |
| affiliate 披露段 | 自动渲染 1 段 | 自动渲染 1 段 |
| `<a class="cta">` | 1 | 1 |
| `data-video-id` | 2 | 2 |
| 构建页大小 | 29,966 bytes | 26,837 bytes |

两页 `data-video-id` 计数均为 2，缩略图走本地 facade，`youtube.com/embed` iframe 计数为 0。

---

## 4. 视频（每篇 2 条，均为同款第三方评测）

| 文章 | 视频 | 频道 | 内容 |
|---|---|---|---|
| Smart Cup | `1ReKK2Elyjk` | The Healthy Yinzer | "Is This the Future of Cupping? My Experience with the Revo Smart Cupper" — 7 章：拔罐介绍、配件、设备设置、上罐、结果、24 小时回访、结论 |
| Smart Cup | `PqtjcqDSN_o` | Dr. Alyssa Hickey | "Cupping for headaches, neck and shoulder tension with the REVO smart cupper" — 5 章：应用、进阶模式、时长与罐印、事后护理 |
| Genie | `Tx8Si-Gcyzs` | The Jess Nichole | "Does Revo Face Genie Skincare Tool Actually Work? Full Review & Real Results!" — 13 章，依次演示红/绿/蓝光 + 护肤步骤 |
| Genie | `EPI0Xs_x0AI` | Paola | "How to Use the REVO Face Genie + My Real Results (Light Therapy Routine & Honest Review)" — 用法、三色光对应、淋巴引流手法 |

均未超过 2 条上限，视频标题、频道与视频页一致（oembed 核对）。

---

## 5. 图片分配与图文匹配

| 槽位 | Smart Cup | Genie |
|---|---|---|
| lead.jpg / hero.jpg | 1600×900 合成（黑色主图） | 1600×900 合成（米色主图 + 红蓝绿三色光示意） |
| pick-1.jpg | "Release Tension. Move Freely."（吸+热+红光） | "Real Science, Real Glow"（97% / 87% / 7.5X，137 人样本） |
| pick-2.jpg | "Real Results. Real Relief."（97% / 87% / 79%，112 人调查） | "Red Light — Smooth + Plump" |
| pick-3.jpg | "Relief Where You Need It Most"（颈肩） | — |
| pick-4.jpg | "Technology That Works Deeper"（吸+热+红光） | — |
| video-1.jpg / video-2.jpg | 本地缩略图 1280×720 | 本地缩略图 1280×720 |

- 两张 data 图注的样本量以图片脚注为准：Smart Cup 为 112 人、Genie 为 137 人；正文均如实注明是品牌自评调查，不是临床试验。
- 图片与相邻正文一一对应，未使用无产品的生活方式横幅或别款产品图。
- lead.jpg 由 `build-hero-composites.py` 的同款流程生成；OG 由 `generate-og-images.py` 生成（1200×630）。
- 全局脚本顺带重生成的 6 个无关 OG（3 Resilia + 3 Seed）已回滚，未提交。

媒体分布（正文行扫描，占全文百分比）：

```
revo-original-4-in-1-smart-cup-review  11,592 chars  8 媒体
  gaps: 17.1 / 7.4 / 8.6 / 7.5 / 6.2 / 21.9 / 16.4  → 全部 > 6%

revo-genie-facial-massager-review      10,138 chars  6 媒体
  gaps: 18.1 / 8.5 / 18.2 / 20.0 / 18.7  → 全部 > 6%
```

---

## 6. 构建与部署

```
npm run build → 成功
/reviews/revo-original-4-in-1-smart-cup-review/index.html   29,966 bytes
/reviews/revo-genie-facial-massager-review/index.html       26,837 bytes
public/sitemap.xml  →  <loc> 从 75 增至 77
```

改动文件：
- `src/content/reviews/revo-original-4-in-1-smart-cup-review.md`
- `src/content/reviews/revo-genie-facial-massager-review.md`
- `src/data/articleImages.ts`（新增两条 slug → 图片目录映射）
- `public/images/reviews/revo-original-4-in-1-smart-cup-review/`（8 个文件）
- `public/images/reviews/revo-genie-facial-massager-review/`（6 个文件）
- `public/og/revo-*.png`（2 个）
- `public/sitemap.xml`、`src/data/image-dimensions.js`、`.astro/astro/content.d.ts`

上线后验证：两页 HTTP 200，CTA、视频 facade、图片均正常加载。
