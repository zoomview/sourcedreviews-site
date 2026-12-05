# CYMULA 床垫保护垫 联盟任务证据报告

生成时间：2026-12-04（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（Queen 60×80 / Full 54×75），品牌页不单独成文。
视频：经用户确认，两篇均**不放视频**，只用图片。

---

## 1. 三个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

三条短链均返回 HTTP 302。落地地址用于确认商品身份，**不出现也不出现在发布 CTA 中**。

| 短链 | 302 落地对象 | 确认身份 |
|---|---|---|
| `sk0drpzyzzsknq1e` | ASIN `B0HB9241F3` | CYMULA Queen Sherpa Pillow Top Mattress Topper，60×80in |
| `d514pnrwbc31b5a6` | ASIN `B0HB993D9L` | CYMULA Full Size Sherpa Pillow Top Mattress Topper，54×75in |
| `18m3b7hk926xc0vy` | store/page `4229EE75-2532-4079-AE2A-41D147793447` | CYMULA 品牌店铺页 |

三条链接共用同一 maas 归因参数（`maas_adg_api_590698677866775080_static_9_129`），说明同属一个推广计划。

---

## 2. 关键发现：两个链接是同一款产品的两个尺码

这是本次任务最重要的事实，决定了文章的写法：

- 品牌同为 **CYMULA**，Model Name 同为 **CDZ**。
- 型号仅尺码后缀不同：`XCL-2026-YGRCD-Queen-white-N1` 与 `XCL-2026-YGRCD-Full-white-N1`。
- **评分完全相同**：两个页面都显示 4.5 星、**977 条评分**。
- **BSR 完全相同**：两个页面都是 `#466,324 in Home & Kitchen`、`#433 in Mattresses`。
- **商品图完全相同**：两页的 6 张主图 ID 逐一对应（`71K9gtGjN8L`、`718NjSLE0oL`、`81GMrNGaUOL`、`71YgKfRzL1L`、`71XkF3rukYL`、`61uL9tLJGvL`）。

结论：这是同一个父链接下的尺码变体，评分与排名由父链接聚合。**977 条不是「977 个 Queen 买家」**，两篇文章都明确写出了这一点。

为什么仍写两篇：每个尺码有独立 ASIN 与独立短链，联盟归因需要落地页分离；且 `queen mattress topper` 与 `full mattress topper` 是两个不同的搜索意图。为避免近似重复内容，两篇按**尺码场景**做了实质分工：

| | Queen 篇 | Full 篇 |
|---|---|---|
| 主攻意图 | 双人床 / 主卧，尺寸是否精准贴合 | 单人床 / 客卧，**买错尺码**的风险 |
| 核心论点 | 8–21in 口袋是本篇最强参数 | Full 最常被误当 Queen，先量床再买 |
| 特色内容 | 60×80 与标准 Queen 尺寸逐项对照 | Twin/Full/Queen/King 全尺寸对照表 + 「双人床≠Queen」 |
| 共用事实 | 填充物披露、无厚度数字、评分聚合、护理规则（表述不同） | 同左 |

---

## 3. 两篇文章与 CTA 顺序（构建产物实测）

```
cymula-sherpa-mattress-topper-queen-review
  1. https://pwiz.co/go/sk0drpzyzzsknq1e     ← 单品（在前）
  2. https://pwiz.co/go/18m3b7hk926xc0vy     ← 品牌/店铺（在后）

cymula-sherpa-mattress-topper-full-review
  1. https://pwiz.co/go/d514pnrwbc31b5a6     ← 单品（在前）
  2. https://pwiz.co/go/18m3b7hk926xc0vy     ← 品牌/店铺（在后）
```

逐字节校验：三条短链在各自文章中出现次数均为 1，未改写、未规范化、未追加参数。产物中去重后的 `pwiz.co/go/` 目标仅上述三个，无第四个变体。品牌页未单独成文。

---

## 4. 零价格、零 ASIN、零库存话术（构建产物扫描）

| 检查项 | Queen | Full |
|---|---|---|
| `$` 符号 | 0 | 0 |
| `price` 相关（除 CTA 固定提示） | 0 | 0 |
| `amazon.com` / `amzn.to` | 0 / 0 | 0 / 0 |
| ASIN 样式串 `B0[A-Z0-9]{8}` | 0 | 0 |
| 库存话术（in stock / out of stock / only N left） | 0 | 0 |
| 奖项话术（best seller / Amazon's Choice / award-winning） | 0 | 0 |
| affiliate 披露段 | 1（仅模板） | 1（仅模板） |
| `<a class="cta">` | 2 | 2 |

**一处自查修正**：Full 篇初稿写过「you are not the typical buyer of a **$70** topper」——出现了具体价格，已删除，改为「a topper at this end of the market」。内部抓到的价格（Queen 侧 76.99、Full 侧 69.99）全程未进入正文。

评分呈现：两篇都写成「platform aggregate」，并显式说明 `We have not scored this product ourselves`，未给出编辑部自评分（`Our score` 在两页产物中均为 0 次）。

---

## 5. 填充物：listing 自相矛盾（本次最有价值的发现）

- 五点描述原文：*"uses **Plush Down Fill** beneath its quilted surface"* —— 字面像羽绒。
- 同一 listing 的分层图原文：**"Extra Thick Snow Down Alternative (30% 3D + 70% 7D)"** —— 化纤仿羽绒，3 旦 + 7 旦混纺。

两篇文章都把这一矛盾摆出来，并明确：**对羽绒过敏/哮喘/纯素家庭，认分层图，不要认五点描述**。3D/7D 只作一般纺织常识解释（细旦给手感、粗旦抗塌陷），不当作本产品的实测结论——因为页面没有公布填充克重、没有公布面料成分百分比。

页面**未公布任何厚度英寸数**（标题只有 "Extra Thick"），也没有 loft 高度、没有填充重量。两篇都把这点作为主要购买风险写出，不给数字。

---

## 6. 护理规则（逐字核对 g2 图）

| 项目 | 原文表述 |
|---|---|
| 日常 | Daily care: Wipe with a damp cloth. |
| 常规水洗 | Frequent washing not recommended. |
| 需要水洗时 | Wash cold, gentle cycle, large-capacity washer. Tumble dry low thoroughly. |
| 禁止 | Do not iron or dry clean. |
| 开箱 | Vacuum-packed shipping may make it look thinner at first |
| 恢复三步 | 1 Lay Flat After Unboxing / 2 Gently Massage & Fluff The Filling / 3 Tumble Dry Low 20 Mins • Air 4–6 Hrs |

「不建议频繁水洗」+「需要大容量洗衣机」这一组合被两篇都写成实际购买门槛，而不是脚注。

---

## 7. 图片：源图、分配与渲染痕迹

### 7.1 六张源图（均为 listing 原图，`_AC_SL1500_` 档）

| 代号 | 图 ID | 尺寸 | 内容 |
|---|---|---|---|
| g1 | `71K9gtGjN8L` | 1254×1254 | 雪窗+壁炉场景，特写厚垫与深灰绒包边 |
| g2 | `718NjSLE0oL` | 1254×1254 | Easy Setup 三步 + 五个护理图标 |
| g3 | `81GMrNGaUOL` | 1500×1500 | 俯拍女子睡在垫上，灰色流苏毯 |
| g4 | `71YgKfRzL1L` | 1500×1500 | Premium Sherpa Material 手按特写 + 三个图标 |
| g5 | `71XkF3rukYL` | 1483×1500 | PERFECTLYTOSS 深口袋特写 + 六睡姿 |
| g6 | `61uL9tLJGvL` | 1214×1188 | Extra-Thick 三层分解图 |

### 7.2 两篇的分配（互不复用同一文件）

| 槽位 | Queen | Full |
|---|---|---|
| hero.jpg | g1（雪窗壁炉） | g3（俯拍睡姿） |
| pick-1.jpg | g5（深口袋，原图） | g6 **裁切**：填充物标注区域 |
| pick-2.jpg | g6（分层图，原图） | g4（手按特写） |
| pick-3.jpg | g2（Easy Setup，原图） | g2 **裁切**：三步 + 护理图标条 |

- Full 的两张为同源裁切：pick-1 = g6 `(620,110)-(1214,520)` 594×410；pick-3 = g2 `(0,595)-(1254,1254)` 1254×659。裁切后 MD5 与源文件、与 Queen 篇任一文件均不同，全部 8 个文件的 MD5 重复数为 **0**。
- 两篇各自的图片在正文中的位置（估算）：Queen 0% / 25% / 42% / 68%；Full 0% / 38% / 55% / 72%——均跨全文分布，未集中在前半段或首屏。
- lead.jpg 由 `scripts/build-hero-composites.py` 生成（1600×900，207KB / 196KB）；OG 由 `scripts/generate-og-images.py` 生成（1200×630，579KB / 591KB）。
- 全局 OG 脚本顺带重生成的 6 个无关文件（3 个 Resilia + 3 个 Seed）已回滚，保持本次提交干净。

### 7.3 渲染痕迹（已写入正文，作为可信度提示）

- **g4 的手是六指**：从左至右五根长指加右侧拇指，指甲位置与指节数量均不成立。
- **g1 的壁炉/雪窗场景**是明显合成，火焰与窗外雪景无摄影质感。
- **两处排版错误**：g5 标题 `PERFECTLYTOSS`（Perfectly 与 Toss 之间缺空格）、`HOLD 8"-21"MATTRESS`（21" 与 MATTRESS 之间缺空格）。
- 绗缝：正面图（g1/g2/g3/g6 顶层）一致为**宽波浪通道**；g6 底层为**菱形格**（贴床垫那面，属正常换针）；g5 小圆图为 **2×2 方格**，与正面不完全一致。

结论（两篇均写明）：这些是**为页面组装的渲染图**，不是交付实物的照片；可用于看结构，不能当作到手样貌的证据。

---

## 8. 视频：为什么最终不放

用户明确要求找对应单品的 YouTube 评测。实际情况：

- 搜遍 `CYMULA mattress topper review`、`sherpa mattress topper review`、`white sherpa pillow top mattress topper`、`Cymula sherpa mattress topper`、`pillow top mattress topper 8-21 deep pocket review`、`snow down alternative mattress topper review`、`mattress topper with skirt review 2026` 等七组查询。
- **没有一条是这款白色仿羊羔绒垫的评测。** 出现的 CYMULA 视频讲的是同品牌**其他产品**：记忆棉露营垫、凉感垫、Fleece Bubble 枕顶垫、竹纤维垫、6 英寸折叠垫。
- 这些同品牌视频播放量多为 **1–112**（其中一支 1 播放、一支 8 播放、一支 2 播放），符合批量生成评测账号特征。

已向用户说明并给出三个选项，用户选择：**两篇都不放视频，只用图片**。因此两页 `yt-facade` 与 `youtube.com/embed` 计数均为 0。

---

## 9. 内置事实清单（两篇共用，表述不同）

| 事实 | 来源 |
|---|---|
| 品牌 CYMULA，Model Name CDZ | 规格表 |
| Queen 60×80in / Full 54×75in | 标题与五点描述 |
| 8–21in 高弹口袋，360° 全包 | 五点描述 + g5/g6 |
| 4.5 星 / 977 条评分（**尺码聚合**） | `averageCustomerReviews` 区块 |
| BSR #466,324 Home & Kitchen；#433 Mattresses（**聚合**） | 规格表 |
| 提供 Twin / Full / Queen / King | 变体选择器 |
| 填充为 Snow Down Alternative 30% 3D + 70% 7D | g6 分层图 |
| 无厚度英寸数、无填充克重、无面料成分百分比 | 全页缺失 |
| 深灰羊羔绒包边 + 白色缎面弹性裙边 | g1/g2/g5/g6 |
| 真空压缩发货，需拍松 + 烘干 + 晾置 | 五点描述 + g2 |

两篇都写明：编辑部**未购买、未试睡、未水洗**，全文不构成实测报告。

---

## 10. 构建与部署

```
npm run build  → 成功
/reviews/cymula-sherpa-mattress-topper-queen-review/index.html   35,284 bytes
/reviews/cymula-sherpa-mattress-topper-full-review/index.html    34,613 bytes
```

产物核验：两页各 1 条披露、2 个 CTA（单品在前、品牌在后）、互链指向对方尺码、JSON-LD 含 Article / BreadcrumbList / WebPage / WebSite / Organization / Person / ImageObject、`Our score` 缺席、sitemap 新增 2 条。

生成文件处理：`refresh-dates` 会把与本任务无关的 roundup 与分类页日期一并刷新，因此未整跑；只手工向 `src/data/article-updates.js` 插入本任务两条记录（`cymula-sherpa-mattress-topper-*-review` → `2026-12-04`），再重建 sitemap，使 diff 只含本任务内容。

### 生产环境实测（2026-12-04）

提交 `7436e9a` / `9543540` 后由 Cloudflare Pages 自动部署。轮询确认：前 3 次两条 URL 返回 404，第 4 次（约部署后 1 分钟）转为 200，并已确认最新措辞（`large rounded puffs`）已在生产 HTML 中生效。

```
GET /reviews/cymula-sherpa-mattress-topper-queen-review/   200
GET /reviews/cymula-sherpa-mattress-topper-full-review/    200
```

生产 HTML 与本地 `dist/` 逐项一致：各 1 条披露、2 个 `<a class="cta">`（单品在前、品牌在后）、互链指向对方尺码、`yt-facade` 与 `youtube.com/embed` 均为 0、JSON-LD 含 Article / BreadcrumbList / WebPage / WebSite / Organization / Person / ImageObject、`Our score` 缺席。零泄漏复查（生产页实抓）：`$` 0 次、`amazon.com` 0 次、ASIN 样式串 0 个、库存/奖项话术 0 处。

---

## 11. GSC 索引请求（2026-12-04）

属性：`https://sourcedreviews.com/`（域名级）。沿用站内既有批量脚本 `.scratch/gscbatch9.ps1`。

| # | URL | 提交前状态 | 结果 | 新 opaque id |
|---|---|---|---|---|
| 1 | `/reviews/cymula-sherpa-mattress-topper-queen-review/` | `notindexed` | **REQUESTED** | `3d-18V6Olww-TopD4M6qSQ` |
| 2 | `/reviews/cymula-sherpa-mattress-topper-full-review/` | `notindexed` | **REQUESTED** | `i4EfmHEAkXxPwnx8Urji8w` |

两条均取得完整证据：地址栏铸出**新的** opaque id（与上一条不同）、页面正文含目标 slug、绿色「已请求编入索引」横幅、状态读回 `requested`。提交前状态为 `notindexed`，说明 GSC 已抓到这两个新页面。

日志：`.scratch/gsc-cymula.log`；截图与正文：`.scratch/shots/cymula/`；提交清单：`.scratch/gsc-urls-cymula.txt`。

---

## 12. 未解决项

1. **厚度无法确认**。listing 全页没有英寸数，也没有填充克重，因此文章只能说「extra thick 是形容词」，无法给出可比数值。
2. **面料成分百分比缺失**。cover 的纤维构成未公布，无法判断是否为纯聚酯。
3. **评分无法按尺码拆分**。977 条为父链接聚合，两篇文章都只能这样陈述，不能拆出 Queen 或 Full 各自的样本量。
4. **六张图为渲染而非实拍**，因此对「到手是否同款」不能作任何保证；正文已明示。

---

## 13. 上线后修订：删除与商品无关的表述（2026-12-05）

初稿在两篇文章里写了三处针对 listing 制图质量的内容：

1. 「手部特写是六指」——声称渲染图存在 AI 作图的解剖错误；
2. 「这些是为页面组装的渲染图，不是交付实物照片」整段；
3. 「PERFECTLYTOSS 缺空格、21"MATTRESS 缺空格」这类排版错字，单列一节。

**这些已全部删除**，理由：

- 与「这张床垫值不值得买」无关。读者要判断的是尺寸、口袋、填充、护理，不是供应商美工有没有出错。把制图瑕疵写成并列的「发现」，会让读者困惑，属于本末倒置。
- 其中「六指」一条本身也不成立。把原始 1500×1500 图放大逐个指头数，是 **4 指 + 1 拇指 = 5 个指头**，属正常解剖结构；低分辨率裁切时误判为 6。等于凭空给产品安了一个不存在的缺陷。

**保留的部分**：五点描述写 "Plush Down Fill"、分层图写 "Snow Down Alternative (30% 3D + 70% 7D)" 这处矛盾。它直接决定羽绒过敏/哮喘/纯素人群要不要买，是真正影响决策的信息，与美工质量无关。

原「Where the listing is sloppy」/「Where the page is careless」两节已改写为「Where the page contradicts itself」，只保留填充物命名这一条。
