# Resilia 联盟任务证据报告

生成时间：2026-11-23（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/

---

## 1. 四个 pwiz.co 短链的跳转映射（发布前核验）

四个链接全部返回 HTTP 302 跳转，落地地址用于确认商品身份，不出现在发布 CTA 中。

| 短链 | 302 落地地址 | 确认身份 |
|---|---|---|
| `hrcr2nqs3n541gta` | `https://www.amazon.com/stores/page/736E510E-2587-44A3-A4B8-35BBC28CEAAF?maas=...` | Resilia 官方品牌店铺页（Amazon store） |
| `zqb2g8v9mghhkfys` | `https://www.amazon.com/dp/B0G6B59FT5?maas=...` | Resilia Oil Of Oregano Softgels with Black Seed Oil — 120 Softgels |
| `d98y0sew13bggz32` | `https://www.amazon.com/dp/B0H8QBR1DN?maas=...` | Resilia Ceylon Cinnamon Capsules with Berberine HCl, 60 Vegetable Capsules |
| `hxjh50fczxytta7n` | `https://www.amazon.com/dp/B0GWRZSRH7?maas=...` | Resilia Odorless Aged Garlic Softgels (60 Count) |

品牌页佐证：
- 店铺页 title：`Amazon.com: Resilia oil of Oregano`（HTTP 200，360,479 bytes）
- 商品页 Brand 字段：`Resilia Oil Of Oregano`；Manufacturer：`RESILIA`
- byline：`Visit the Resilia Oil Of Oregano Store`
- 官方站 https://resilia.shop/ → HTTP 200

---

## 2. 三篇文章与 CTA 顺序（生产环境实测）

生产页面 HTML 中 `<a class="cta">` 按文档顺序提取结果：

```
resilia-oil-of-oregano-softgels-review
  1. https://pwiz.co/go/zqb2g8v9mghhkfys     ← 单品
  2. https://pwiz.co/go/hrcr2nqs3n541gta     ← 品牌/店铺

resilia-ceylon-cinnamon-review
  1. https://pwiz.co/go/d98y0sew13bggz32     ← 单品
  2. https://pwiz.co/go/hrcr2nqs3n541gta     ← 品牌/店铺

resilia-aged-garlic-softgels-review
  1. https://pwiz.co/go/hxjh50fczxytta7n     ← 单品
  2. https://pwiz.co/go/hrcr2nqs3n541gta     ← 品牌/店铺
```

逐字节校验：
- 三个短链在各自文章中出现次数均为 1（`t.count(link) == 1`），未被改写、未被规范化、未追加参数
- 三个 CTA 中 `amazon.com` 出现次数均为 0
- 无 Resilia 品牌页独立评测文章（符合「品牌页不需要单独写评测」）

---

## 3. 生产环境 HTTP 核验

```
GET /reviews/resilia-oil-of-oregano-softgels-review/    200
GET /reviews/resilia-ceylon-cinnamon-review/            200
GET /reviews/resilia-aged-garlic-softgels-review/       200

GET /                                            200  48621b
GET /categories/reviews/                         200   9663b
GET /sitemap.xml                                 200   9168b
```

图片与 OG（全部 200）：
```
/images/reviews/resilia-oil-of-oregano-softgels/   hero.jpg lead.jpg pick-1..6.jpg
/images/reviews/resilia-ceylon-cinnamon/          hero.jpg lead.jpg pick-1..7.jpg
/images/reviews/resilia-aged-garlic-softgels/     hero.jpg lead.jpg pick-1..7.jpg
/og/resilia-oil-of-oregano-softgels-review.png    200  407398b
/og/resilia-ceylon-cinnamon-review.png            200  391903b
/og/resilia-aged-garlic-softgels-review.png       200  361771b
```

sitemap 收录：
```
resilia-aged-garlic-softgels-review
resilia-ceylon-cinnamon-review
resilia-oil-of-oregano-softgels-review
```

首页 featured 前三篇（同日 2026-11-23 排序稳定）：
```
/reviews/resilia-aged-garlic-softgels-review/
/reviews/resilia-ceylon-cinnamon-review/
/reviews/resilia-oil-of-oregano-softgels-review/
/reviews/tcl-nxtpaper-14-review/            ← 第四篇仍为既有内容
```

---

## 4. 零价格与合规核验

| 检查项 | 结果 |
|---|---|
| 三篇正文中 `$` 字符 | 0 / 0 / 0 |
| 三篇正文价格类词（price of / MSRP / list price 等） | 无 |
| 生产 HTML 中 `$` | 0 / 0 / 0 |
| 亲手测试声明 | 三篇均含明确「未亲手测试」声明 |
| 买家引语 | 无（未读取评论正文，不编造引语） |
| 奖项 / 认证 / 库存保证 | 无 |
| 竞品信息 | 无 |
| 联盟披露 | 由站点模板统一输出（`Disclosure.astro` + 文章页底部） |

---

## 5. 标签事实与证据归因

### B0G6B59FT5 牛至油 + 黑种草油
- 每份 300 mg 牛至油，标准化至 165 mg carvacrol；+ 200 mg 黑种草油
- 标签另标 20:1、冷压黑种草油；牛至物种标为 *Origanum minutiflorum*
- 每份 2 粒；单袋 30 份 / 60 粒；两袋共 120 粒 / 60 份
- 胶囊：明胶 + 大豆油载体（Supplement Facts 辅料：Soybean Oil、Softgel (gelatin, glycerin, purified water)）
- 软胶囊尺寸（放大图核准）：**15.4 × 8.5 mm**
- 背标产地声明：`MADE IN CHINA`
- 包装内部不一致，已在正文如实披露：宣传图标写 `SOY-FREE` / `SOY EXCLUDED`，而 Supplement Facts 辅料写有 `Soybean Oil`，`FORMULATED WITHOUT` 仅列 Gluten / Dairy / GMOs / Artificial Flavors
- 聚合评分：4.2 / 5，18,041 ratings
- 排除图片：`08_7190Z8WA15L.jpg`（"RESILIA vs. Other Brands" 竞品对比图，未进入文章）

### B0H8QBR1DN 锡兰肉桂 + 小檗碱
- 每份（2 粒）1,000 mg *Cinnamomum verum* 树皮提取物 + 500 mg 小檗碱 HCl；合计 1,500 mg
- 60 粒 / 30 份；HPMC 植物胶囊
- 背标产地声明：`MADE IN USA`
- 聚合评分：4.3 / 5，419 ratings
- 剂量对照已在正文写明：NCCIH 描述的临床用法为 200–1,000 mg、每日 2–3 次；本品为每日一次 500 mg

### B0GWRZSRH7 陈年大蒜 + CoQ10 + MK-7
- 每份 600 mg aged garlic blend（deodorized garlic oil & garlic extract）+ 50 mg ubiquinol CoQ10 + 180 mcg 维生素 K2（MK-7，150% DV）
- 胶囊：`gelatin (bovine)`，辅料含 sunflower oil / glycerin / purified water / beeswax → 非素食
- 背标产地声明：`MADE IN CHINA`
- 聚合评分：4.4 / 5，6,524 ratings（页面上的 152 ratings / $29.97 属于替代品 ASIN `B0GY498C1C`，已排除）

### 引用来源
| 来源 | 用途 |
|---|---|
| NCCIH — Garlic | 总/LDL 胆固醇小幅作用、血压与血糖证据有限、免疫宣称证据薄弱 |
| NCCIH — Cinnamon | 研究不支持肉桂用于任何健康状况；物种与香豆素差异；孕期安全 |
| NCCIH — Diabetes and Dietary Supplements | 小檗碱 2021 年 46 项研究/4,158 人、临床剂量区间、副作用、药物相互作用；补充剂不可替代处方药；CoQ10 证据混杂 |
| MedlinePlus — Warfarin | 需告知医生/药师所服维生素、营养补充剂与草本产品；点名 garlic、coenzyme Q10 为可能相互作用产品；维生素 K 影响华法林效果 |

所有产地均写作「标签声明」（the label states MADE IN USA / MADE IN CHINA），未写成独立核验的原产地事实。

---

## 6. 图片槽位与源图一致性

三套共 23 张已安装图片全部通过 SHA-256 源/目标逐字节比对（`BAD: none`），并逐张 `read` 目视核对。

```
public/images/reviews/resilia-oil-of-oregano-softgels/
  hero.jpg    <- 01_71cVjTiaNeL.jpg    sha=66ce872a1523
  pick-1.jpg  <- 02_81tWNulncmL.jpg    sha=0e51879f6ece
  pick-2.jpg  <- 03_71OkXz6dbOL.jpg    sha=3e5b3c1036eb
  pick-3.jpg  <- 04_71n+DgoHTZL.jpg    sha=5342c8e6ea11
  pick-4.jpg  <- 05_814QAberYXL.jpg    sha=7d68806e1724
  pick-5.jpg  <- 06_71tla5F43QL.jpg    sha=6b156dc048c7
  pick-6.jpg  <- 07_71m9yj1venL.jpg    sha=42977e5e695a
  （08_7190Z8WA15L.jpg 为竞品对比图，已排除）

public/images/reviews/resilia-ceylon-cinnamon/
  hero.jpg    <- 01_81t-KLknF1L.jpg    sha=3faf0f918f2e
  pick-1.jpg  <- 02_71O7+ivbf9L.jpg    sha=63fde6c3d49d
  pick-2.jpg  <- 03_81N0Sb9IAzL.jpg    sha=b8d417938c82
  pick-3.jpg  <- 04_81XauwmBI4L.jpg    sha=0c91c0fd83ba
  pick-4.jpg  <- 05_81e4WLTuLqL.jpg    sha=de27971c2498
  pick-5.jpg  <- 06_814wdHS4eUL.jpg    sha=99929e7a53af
  pick-6.jpg  <- 07_81pEyTeWwFL.jpg    sha=6d8bcea9b770
  pick-7.jpg  <- 08_81BsQthDNhL.jpg    sha=8fdcd8bb69e5

public/images/reviews/resilia-aged-garlic-softgels/
  hero.jpg    <- 01_812Tm9JlW1L.jpg    sha=c823119877ba
  pick-1.jpg  <- 02_71WWukr1pDL.jpg    sha=d4441ae81ad6
  pick-2.jpg  <- 03_81DvAsGKpLL.jpg    sha=56ae15aadde1
  pick-3.jpg  <- 04_81+UfOVSqSL.jpg    sha=8239900a0734
  pick-4.jpg  <- 05_81lVQww15hL.jpg    sha=042778151613
  pick-5.jpg  <- 06_91+g0TmFPVL.jpg    sha=66b9aa0177c7
  pick-6.jpg  <- 07_81yI0k-+kZL.jpg    sha=144df54bd3e8
  pick-7.jpg  <- 08_81sDhOSm6+L.jpg    sha=5dd4131110cf
```

lead.jpg 由 `scripts/build-hero-composites.py` 从 hero.jpg 生成（1600×900，JPEG q86），OG 由 `scripts/generate-og-images.py` 从 hero.jpg 生成。三篇 lead/OG 目视核对：产品主体完整、包装正面清晰、三篇互不相同。

---

## 7. 构建与部署

```
[build] 55 page(s) built in 3.77s
[build] Complete!
```

页面数 52 → 55（新增 3 篇）。

```
ecc1a80  Add three Resilia supplement reviews with supplied short-link CTAs
f95d876  Regenerate sitemap and content types for the Resilia reviews
b0af6a1..f95d876  main -> main
```

两次提交边界与 TCL 先例一致：
- `ecc1a80`：三篇正文、图片目录、OG、ArticleCard 映射
- `f95d876`：生成的 `.astro/astro/content.d.ts` 与 `public/sitemap.xml`

推送后等待 260 秒，Cloudflare 发布完成，生产核验全部通过。
