# Timeline 联盟任务证据报告

生成时间：2026-12-04（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（软胶 / 软糖），品牌页不单独成文。

---

## 1. 三个 pwiz.co 短链的跳转映射（发布前核验，仅供证据）

三个短链全部返回 HTTP 302。落地地址用于确认商品身份，**不出现也不出现在发布 CTA 中**。

| 短链 | 302 落地对象 | 确认身份 |
|---|---|---|
| `mmbt8e60rv1q204t` | ASIN `B0F5FPSDQV` | Timeline Mitopure Urolithin A Supplement Softgels（60 粒 / 30 份） |
| `7nsxf89pzb5w62jm` | ASIN `B0F1ZJM7X6` | Timeline Mitopure Urolithin A Supplement Gummies（60 粒 / 30 份，草莓味，UPC `810168810034`） |
| `kge71jrkf1rf0wax` | store/page `207B43B6-FAAB-40D6-BCA7-BF1BFDD607B4` | Timeline Amazon Store 品牌页 |

以上 ASIN、store id、落地 URL 全部属于证据范围，正文、CTA、图片 alt、JSON-LD 中一律不得出现。构建产物实测：`amazon.com` 出现 0 次、ASIN 样式串 0 个、`$` 0 次。

---

## 2. 两篇文章与 CTA 顺序（构建产物实测）

```
timeline-mitopure-urolithin-a-softgels-review
  1. https://pwiz.co/go/mmbt8e60rv1q204t     ← 单品（在前）
  2. https://pwiz.co/go/kge71jrkf1rf0wax     ← 品牌/店铺（在后）

timeline-mitopure-urolithin-a-gummies-review
  1. https://pwiz.co/go/7nsxf89pzb5w62jm     ← 单品（在前）
  2. https://pwiz.co/go/kge71jrkf1rf0wax     ← 品牌/店铺（在后）
```

逐字节校验：三个短链在各自文章中出现次数均为 1，未改写、未规范化、未追加参数。CTA 文本统一为 `View the <单品> on Amazon` / `View the Timeline brand store on Amazon`，每个 CTA 下方各带一行 `Prices and availability change daily on Amazon — check the listing for the current offer.`。

`dist/` 产物中 `pwiz.co/go/` 短链去重后仅出现上述两个/三个目标，无第四个变体。

---

## 3. 零价格与合规核验（构建产物正则扫描）

两页扫描结果一致：

| 检查项 | softgels | gummies |
|---|---|---|
| `$` 符号 | 0 | 0 |
| `price` 词 | 2（均为 CTA 下方固定的「Prices and availability change daily」提示） | 2（同） |
| `amazon.com` / `amzn.to` | 0 / 0 | 0 / 0 |
| ASIN 样式串 `B0[A-Z0-9]{8}` | 0 | 0 |
| 库存话术（in stock / out of stock / currently available / add to cart） | 0 | 0 |
| 奖项话术（best seller / Amazon's Choice / award-winning） | 0 | 0 |
| affiliate 披露段 | 1（仅模板生成） | 1（仅模板生成） |
| `<a class="cta">` 数量 | 2 | 2 |

**披露去重**：初稿两篇正文末尾各手写了一遍披露段，与 `src/pages/reviews/[slug].astro` 在 `RelatedReviews` 之后自动渲染的那段重复，构建后各出现 2 次。已删除正文手写副本，现各 1 次，与站内其它单品评测页（如 `resilia-aged-garlic-softgels-review`）一致。`BaseLayout.astro` 里已有的全局 `partnerwhiz-verify` meta 与披露条未重复添加。

---

## 4. 人类随机对照试验清单（9 项）与 2026 系统综述的 5 项纳入研究

初稿两篇都写成「人类随机试验共 5 项」，这是错的：5 是**2026 年系统综述纳入的「有肌肉结局」的 RCT 数**，不是全部人类 RCT 数。修正后的口径：

- 本次读到全文的 9 项人类随机对照试验：Andreux 2019、Singh/ATLAS 2022、Liu/JAMA 2022、Nishimoto 2022（血管/肠道）、Zhao 2024、Denk 2025、Whitfield 2025、Acevedo 2025、da Costa Pinaffi-Langley 2026。
- 2026 系统综述（PMID 42559151）纳入 5 项、共 236 人：**Liu 2022、Singh/ATLAS 2022、Zhao 2024、Whitfield 2025、Monsalve Acevedo 2025**。
- 综述检索范围：PubMed / Embase / Web of Science / Scopus，截至 2025-12-15，仅英文文献（PROSPERO CRD420251270987）。因此 2026-10 那项内皮 RCT **晚于综述检索截止日**，不在其纳入集内——两篇现在都单独写它，并明确它是「综述之后的新证据」。
- 综述只合并了一个结局：六分钟步行距离，合并差值 +17.03 m，95% CI −5.33 至 39.40，`p = 0.135`，`I² = 0%`，GRADE 确定性低。力量、耐力、有氧能力与生物标志物均为探索性、假设生成性质。
- 综述偏倚风险判定：**Liu、Singh/ATLAS = 低风险**；**Zhao、Whitfield、Acevedo = 存在一些顾虑**。初稿把后三项一并描述为「独立」，已逐项改写。

---

## 5. 三项运动员研究的资金与利益冲突（逐研究）

初稿两篇都写了「没有任何试验纳入受训运动员」，这是**事实错误**：综述纳入的 5 项里有 3 项纳入受训者。已改写为准确表述，并保留「剂量错配」的提醒。

### Zhao 2024（PMID 39487653，PMCID PMC11536656，DOI 10.1080/15502783.2024.2419388）
- 设计：20 名抵抗训练男性（平均 24.1 岁，平均训练年限 4.40 年），双盲安慰剂对照，8 周，1 g/天；每次 2 粒 250 mg 胶囊（早、晚各一次）。
- 组间结果：60% 1RM 卧推力竭次数 +2.00 次（`p = 0.011`）；股四头肌 MVIC +43.50 Nm（`p = 0.048`）——均显著。
- 组间**不显著**：卧推 1RM +3.50 kg（`p = 0.462`）、深蹲 1RM +2.55 kg（`p = 0.710`）。故「8 周 + 肌肉力量」不成立。
- 资金：江苏省第 14 个五年教育计划 `[C/2022/01/78]`；论文声明无潜在利益冲突。
- 但用材：UA 粉来自美国 Timeline Mitopure 品牌；每日 4 粒 250 mg，即本产品的**两份日剂量**。
- 综述判定：存在一些顾虑（随机化报告、结果选择性报告）。

### Whitfield 2025（PMID 40839339，PMCID PMC12628386，DOI **10.1007/s40279-025-02292-5**）
- 注：早期误记为 `02290-5`，已按原文更正。
- 设计：42 名高水平男性耐力跑者（平均 27.2 岁），海拔 1,700–2,200 m 的三周强化训练营，4 周，1,000 mg/天（每日晨起 4 粒 250 mg）。
- 结果：3,000 m 计时试验两组均无显著改善（UA `p = 0.116`）；自觉用力降低、肌酸激酶下降（`p < 0.0001`）；有氧能力无显著处理效应（`p = 0.138`），尽管 UA 组内 VO₂max 上升幅度较大。
- 资金与归属：受 Amazentis SA 研究资助（L.M.B.、J.A.H.）；A.M.F.、D.D.、A.S. 为 Amazentis 员工，Amazentis 为该临床研究申办方；J.W. 获 Amazentis 差旅支持；另有 Nestlé 与顾问委员会关系披露。
- 该文可及全文中**没有 `Mitopure` 字符串**，因此正文不写「使用了 Mitopure 品牌材料」。

### Acevedo 2025（PMID 41245402，PMCID PMC12611738，DOI 10.3389/fnut.2025.1674446）
- 设计：20 名男子青训营足球运动员（平均 17.5 岁），季前期 6 周，1,000 mg/天（调味粉剂，混在训练后蛋白饮料里），单盲、等热量安慰剂。
- 结果：Yo-Yo IRT1 较安慰剂多 239 m（95% CI 20–454，`p = 0.048`）；反向纵跳高度 +3.33 cm（`p = 0.020`）。冲刺速度、跳跃功率、冲量、离心时长、唾液抗氧化指标均无组×时间差异；反向纵跳峰值力量变化**偏向安慰剂**。
- 资金：纽卡斯尔大学来自 Memphasys Ltd 的资助 `G2201336`，资助方不参与研究。
- 利益冲突：M.N. 披露 Timeline Nutrition 报销其参加 ACSM 2025 的差旅食宿；R.A. 披露作为 Memphasys 顾问兼 Scientific Director 获得报酬。
- 该文里的 `15%` 是**同意「补剂改善了有氧耐力」的球员占比**（另有 50% 表示同意），是问卷比例，不是效应量。

> 共同点：三项都用 1 g/天（本产品的两倍日剂量）、样本都很小（20 / 42 / 20）、全部只招男性、综述全部判为「存在一些顾虑」。

---

## 6. ATLAS 结果与 listing 数字的映射

ATLAS（Singh 2022，PMID 35584623，PMCID PMC9133463，DOI 10.1016/j.xcrm.2022.100633），n=88 随机、ITT 全分析 88 人、PP 分析 74 人。

| listing 说法 | 论文实际 | 判定 |
|---|---|---|
| "improve muscle strength up to 12% after 16 weeks" | 腘绳肌平均峰值力矩：安慰剂 −9.8%、**500 mg 组 +12%（`p = 0.027`）**、1,000 mg 组 +9.8%（`p = 0.029`），测点为**第 120 天（四个月末）**；listing 的 "average BMI of 29.52" 正是 500 mg 组基线 BMI（29.52 ± 2.82），另两组为 28.91 与 29.30 | **可对应**，且正好对应本产品的 500 mg 剂量；但只限一个肌群的测力计读数，且对照是下降的安慰剂组 |
| 图形 "Boosts Muscle Strength by 15% (after 8 Weeks)" | 全部文献中**没有**任何「8 周 + 力量 +15%」的结果。唯一的 8 周试验是 Zhao，力量组间不显著 | **不可对应**：指标、时间点、来源三项全错 |
| "boost muscle endurance by 15% after 8 weeks when compared to placebo"（gummy 页面文案） | 唯一的 8 周安慰剂对照耐力结果是 Zhao 的 +2.00 次（`p = 0.011`）与 +43.5 Nm（`p = 0.048`），**论文未报告任何百分比**；文献中唯一的 15% 是 ATLAS 的**总骑行距离组内**变化（1,000 mg 组，四个月末，`p = 0.03` 组内） | **跨研究拼接**：8 周与安慰剂比较指向 Zhao，15% 来自 ATLAS |
| listing 的 "average BMI of 29.52" | ATLAS 500 mg 组基线 BMI | 锁定 500 mg 组 |

ATLAS 的其它关键点（两篇正文已写明）：预注册主要终点是峰值功率输出，**未达标**（安慰剂 +0.7%、500 mg +4.3%、1,000 mg +3.7%，均不显著）；六分钟步行距离只在 1,000 mg 组改善 7%（33.4 m），对安慰剂 `p = 0.098`；峰值 VO₂ / eVO₂max 组间比较 `p = 0.058`。评估时点为基线、两个月中点、四个月终点，**没有八周这个时点**。

**结论：listing 的「15% / 8 周」图形主张，无法归因到任何一篇已发表试验。** 两篇正文均按「manufacturer claim, unverified」处理，不写入任何效应量结论。

---

## 7. 标签与包装事实核验（逐行目视）

对 Amazon listing 的高分辨率图（1500×1500）逐张目视核对：

**软糖 Supplement Facts**
- 每份 2 粒素食软糖，Mitopure Urolithin A 500 mg
- 10 kcal；总碳水 3 g（1% DV）；膳食纤维 3 g（**12% DV**，初稿曾误写 126%）
- 甜味剂 **Reb M**（rebaudioside A）；无总糖行
- 配料：菊粉（chicory root fibre）、有机木薯纤维、纯化水、草莓味与其他天然香料、果胶、甜菜/胡萝卜/蓝莓汁（着色）、Reb M
- 袋正面印有 "SUGAR FREE" 方框徽标；"60 Vegan Gummies"

**软胶 Supplement Facts**
- 每份 2 粒，500 mg；10 kcal；脂肪 1 g；钠 15 mg
- 面板底部可见**四个**标记：Clean Label Project、NSF Certified for Sport、Made in USA、Formulated in Switzerland
- **软糖面板没有任何对应底部标记**——两篇都明确写出这一点，不把软胶的认证外推到软糖

其余边界处理：
- "SUGAR FREE" 属包装原文，不推断「无人工甜味剂」等更大范围的 absence claim。
- Reb M 的「甜菊来源」只作为一般成分信息保留，不写成面板推导出的结论。
- 两个 listing 页面文本中均**不含** `ferment` / `postbiotic`，因此正文不使用「发酵」「后生元」描述这两个产品。
- gummy listing 存在「Mitopure Softgels」的文案错误，正文不复述。
- 两个 listing 的实际 feature 文案是 **"50+ global patents and 5+ gold-standard clinical trials"**（早前扫描到的 `56+` / `10+` 字符串位于 base64 图片数据内，非 listing 文案）。正文引用该原文，并说明专利数是制造类主张、不是疗效证据。

---

## 8. 视频来源与商业披露

每篇只放一个视频，均为真实存在的第三方评测：

| 文章 | 视频 | 频道 | 发布日期 | 商业关系 |
|---|---|---|---|---|
| 软胶 | `UJr_ymCi1uE`《MitoPure Urolithin A – What the Research Actually Tells Us!》 | Joe Cannon | 2025-02-15 | 独立、非赞助（已在正文写明） |
| 软糖 | `SEShnDZKvvY`《Timeline Mitopure Urolithin A Supplement Gummies and Softgels Review》 | Shervin Shares Reviews | 2025-12-06 | 自述通过 Amazon 购买、简介含联盟链接与优惠码、曾有品牌赞助视频（正文写明） |

- 第三个候选 `tyvIdb6xrnw`（Physionic）聚焦免疫研究而非具体产品，**未采用**。
- 缩略图本地托管于 `public/images/reviews/timeline-mitopure-*/video-*.jpg`（1280×720），页面用站内 `yt-facade` 点击加载，产物中 `youtube.com/embed` iframe 数为 **0**。
- 两段视频均按**实际发布日期**呈现（2025 年），不暗示为新品实测。
- Joe Cannon 的错误已纠正：他称 JAMA 队列为「50 多岁」，原文实为 **65–90 岁**（平均 71.7 岁）；他关于首个人体试验的具体分组（35 岁 vs 36 人）**不予采用**，因为 Europe PMC 摘要未披露分配，全文为订阅制。
- Shervin 的 "endurance up to 17%" 属**主观/无出处说法**：对 8 份可及全文（ATLAS、JAMA 2022、血管 2022、2026 内皮 RCT、2026 系统综述）逐一搜索 `17%`，**命中数均为 0**；加入三项运动员试验后仍为 0。正文因此只复述其「非试验结果」的性质，不作为试验结论呈现。

---

## 9. 图片槽位与源图一致性

来源均为对应 listing 的原图，MD5 去重确认 10 张入选图**互不重复**（共享原图已在两篇之间分配，未在两篇内重复使用）：

| 槽位 | 软胶 | 软糖 |
|---|---|---|
| hero.jpg | `B0F5FPSDQV_0` | `B0F1ZJM7X6_0` |
| pick-1 | `B0F5FPSDQV_5` | `B0F1ZJM7X6_6` |
| pick-2 | `B0F5FPSDQV_1` | `B0F1ZJM7X6_1` |
| pick-3 | `B0F5FPSDQV_3` | `B0F1ZJM7X6_2` |
| pick-4 | `B0F5FPSDQV_2` | `B0F1ZJM7X6_5` |
| video-*.jpg | `UJr_ymCi1uE-maxresdefault` | `SEShnDZKvvY-maxresdefault` |

- 已知的 MD5 重复对：`B0F1ZJM7X6_3` = `B0F5FPSDQV_2`，`B0F1ZJM7X6_5` = `B0F5FPSDQV_4`——两对均只取一张分别放入两篇。
- **排除**：竞品对比图（含其他品牌 logo）。
- 逐张目视检查：镜像文字、竞品叠加、字幕、箭头、徽章、包装误导、分辨率——入选图均无问题。
- 记录一处包装文字异常（疑似 "Omega-3 Supplement" 框内文字），因此正文营养数据一律以 Supplement Facts 面板为准，不引用该框内文字。
- `lead.jpg` 由 `scripts/build-hero-composites.py` 生成（1600×900，无损），OG 由 `scripts/generate-og-images.py` 生成（184,712 / 217,380 bytes）；两张 OG 已目视确认包装、"SUGAR FREE"、"60 Vegan Gummies" 均清晰可读且与正文描述一致。
- 全局 OG 脚本顺带重生成的 6 个无关文件已回滚，保持本次提交 diff 干净。

---

## 10. 构建与部署

```
npm run build          → 成功，两个新路由生成
npm run refresh-dates  → 已执行；生成文件的 diff 已收窄至只含本任务两篇
```

新路由：
```
/reviews/timeline-mitopure-urolithin-a-softgels-review/index.html   64,210 bytes
/reviews/timeline-mitopure-urolithin-a-gummies-review/index.html     64,603 bytes
```

产物核验：两页各 1 条披露、2 个 CTA（顺序正确）、互链指向对方文章、JSON-LD 含 Article / BreadcrumbList / WebPage / WebSite / Organization / Person / ImageObject、`Our score` 缺席（评分明确标注为 Amazon 平台聚合分）、sitemap 新增 2 条 `lastmod 2026-12-04`。

生成文件 diff 收窄说明：`refresh-dates` 曾把 5 篇与本任务无关的 roundup 及 10 个分类页的日期一并刷新（那些 roundup 是今天早些时候另一次提交改的，日期表当时没刷新）。为遵守「只提交本次任务文件」，已把 `src/data/article-updates.js` 与 `src/data/page-updates.js` 回退到 HEAD，只手工加入本任务两条 Timeline 记录，再重建 sitemap，最终 diff 只含本任务内容。

### 生产环境实测（2026-12-04）

提交 `4316f5f` 后由 Cloudflare Pages 自动部署。轮询确认：前 3 次两条 URL 返回 404，第 4 次（约部署后 1 分钟）转为 200。

```
GET /reviews/timeline-mitopure-urolithin-a-softgels-review/   200   64,210 bytes
GET /reviews/timeline-mitopure-urolithin-a-gummies-review/     200   64,603 bytes
GET /sitemap.xml                                               200   12,424 bytes（含 2 条新 URL）
GET /og/timeline-mitopure-urolithin-a-softgels-review.png      200   217,380 bytes
GET /og/timeline-mitopure-urolithin-a-gummies-review.png       200   184,712 bytes
GET /images/reviews/timeline-mitopure-softgels/lead.jpg         200    54,576 bytes
GET /images/reviews/timeline-mitopure-gummies/lead.jpg          200    48,701 bytes
```

生产 HTML 与本地 `dist/` 产物逐项一致：各 1 条 affiliate 披露、2 个 `<a class="cta">` 且顺序为「单品在前、品牌在后」、互链指向对方文章、`yt-facade` 1 处、`youtube.com/embed` iframe 0 处、JSON-LD 含 Article / BreadcrumbList / WebPage / WebSite / Organization / Person / ImageObject、`Our score` 缺席。零泄漏复查（生产页实抓）：`$` 0 次、`amazon.com` 0 次、`amzn.to` 0 次、ASIN 样式串 0 个、库存/奖项话术 0 处。正文中 `Zhao` 9 次、`Whitfield` 4 次、`Acevedo` 4 次、`da Costa Pinaffi-Langley` 2 次、DOI 尾号 `38047` 2 次；错误说法 "No trial enrolled trained athletes" 0 次。

---

## 11. GSC 索引请求（2026-12-04）

属性：`https://sourcedreviews.com/`（域名级）。沿用站内既有批量脚本 `.scratch/gscbatch9.ps1`。

| # | URL | 提交前状态 | 结果 | 新 opaque id |
|---|---|---|---|---|
| 1 | `/reviews/timeline-mitopure-urolithin-a-softgels-review/` | `notindexed` | **REQUESTED**（`state=requested`） | `nAzucYZKsUvh6y9f4QhmNg` |
| 2 | `/reviews/timeline-mitopure-urolithin-a-gummies-review/` | `notindexed` | **REQUESTED**（`state=requested`） | `3moF2wwDnatpAPdR46VK9A` |

两条 URL 均取得完整索引请求证据：地址栏铸出**新的** opaque id（与上一条不同）、抓取页面正文含目标 slug、绿色「已请求编入索引」横幅、状态读回 `requested`。提交前状态为 `notindexed` 而非「未收录/无法抓取」，说明 GSC 已经抓到这两个新页面。

日志：`.scratch/gsc-timeline.log`；截图与页面正文：`.scratch/shots/timeline/`；提交清单：`.scratch/gsc-urls-timeline.txt`。

---

## 12. 本次事实修正清单（QA 发现 → 处理）

| # | 初稿问题 | 处理 |
|---|---|---|
| 1 | 两篇都写「人类随机试验共 5 项」 | 改为 9 项可读全文的 RCT，明确 5 项是综述纳入的「肌肉结局」子集 |
| 2 | 两篇都写「没有任何试验纳入受训运动员」 | 删除；改为逐项写 Zhao / Whitfield / Acevedo 的对象、结果与剂量 |
| 3 | 软胶篇缺 2026 年 10 月内皮 RCT | 补入，与软糖篇口径一致 |
| 4 | 「15% / 8 周」被暗示出自某篇试验 | 两篇改为跨研究拼接的说明，声明不可归因 |
| 5 | 「12% / 16 周」被泛化为「肌肉力量」 | 收窄到 ATLAS 500 mg 组腘绳肌平均峰值力矩、第 120 天，并补 BMI 29.52 对应关系 |
| 6 | 软胶篇把血管/肠道试验写成 Singh | 更正为 Nishimoto 2022 |
| 7 | 正文末尾手写 affiliate 披露 | 删除，改由模板统一渲染 |
| 8 | Whitfield DOI 误写 `02290-5` | 更正为 `02292-5` |
| 9 | gummy 面板 126% DV | 更正为 12% DV |
| 10 | 「Amazentis 拥有 Mitopure 商标」的断言 | 收窄为「Amazentis SA 开发了该品牌化合物并提供研究材料」 |
| 11 | 「最独立的研究」等笼统表述 | 改为逐研究陈述资金与冲突 |

---

## 13. 未解决项

1. **「8 周 / 15%」图形的原始出处仍无法确定**。已排除所有可及全文；只能确认它与任何一篇已发表试验都对不上。两篇正文按「manufacturer claim」处理并说明差异。
2. **Andreux 2019 的具体分组与样本分配**无法独立确认——摘要披露剂量、周期、安全性与生物标志物终点，Europe PMC 记录不含全文（DOI 全文为订阅制）。正文因此不使用任何分组数字。
3. Zhao 的表格数值取自 2026 系统综述 Table 2 与正文叙述（PMC XML 无 table 元素，PMC 渲染表格未被解析器捕获）。
