# ALL4JIG 联盟任务证据报告

生成时间：2026-12-31（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（ALL4JIG 1500 Piece Rotating Puzzle Board / ALL4JIG 2000 Piece Rotating Puzzle Board），每个单品一条 pwiz.co 短链、一个单品 CTA。本轮未提供品牌页链接，因此只有单品 CTA，品牌页未单独成文。

---

## 1. 两条 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

| 短链 | ASIN | 确认身份 | 抓取时评级 |
|---|---|---|---|
| `tz1qb1dsbwrzmeqs` | `B09WTSKMVW` | ALL4JIG 1500 Piece Rotating Puzzle Board with 4 Drawer，24.92"x33.58"，Size: Medium-1500pcs | 4.5★ / 10,243 条评级（两个 listing 共用同一评级池） |
| `hdmmc117e8f85k5m` | `B0BN37FZVM` | ALL4JIG 2000 Piece Rotating Puzzle Board with 4 Drawers and Cover，28.5"x40.16"，Size: Large-2000pcs | 同上 |

分组：按产品分类 → 同一品牌、同一系列、两个尺寸；每个尺寸各一篇单品评测（每个单品页对应一篇文章）。两条链接均为 Amazon 单品页（`/dp/`），没有品牌页链接。

---

## 2. 两篇文章与 CTA（构建产物实测）

```
all4jig-1500-piece-rotating-puzzle-board-review
  1. https://pwiz.co/go/tz1qb1dsbwrzmeqs   ← ALL4JIG 1500 Piece Rotating Puzzle Board

all4jig-2000-piece-rotating-puzzle-board-review
  1. https://pwiz.co/go/hdmmc117e8f85k5m   ← ALL4JIG 2000 Piece Rotating Puzzle Board
```

产物校验：每页 `<a class="cta">` 各 1 个，href 与对应短链逐字节一致；另有 `cta-note` 提示「价格与库存每日变化」段落紧随其后。CTA 位于 `## The bottom line` 之前。
href md5：1500 = `2875d159e966a0dc91c5887b12f0b621`，2000 = `f6fef76ed3de43b6be23d333bde9d122`。

---

## 3. 零价格 / 零 ASIN 与构建产物 QA

| 检查项 | 1500 | 2000 |
|---|---|---|
| `$` | 0 | 0 |
| `£` | 0 | 0 |
| `amazon.com` | 0 | 0 |
| ASIN 样式串（`B0…`） | 0 | 0 |
| 库存/奖项话术 | 0 | 0 |
| affiliate 披露段 | 自动渲染（不重复写） | 自动渲染（不重复写） |
| `<a class="cta">` | 1 | 1 |
| `data-video-id`（yt-facade） | 2 | 2 |
| 构建页大小 | 32,914 bytes | 33,044 bytes |
| 正文长度（行扫描） | 14,833 chars | 14,798 chars |
| `## One thing to confirm before you buy` | 有 | 有 |
| `## Sources cited in this article` | 有 | 有 |
| 无上手实测声明 | 有 | 有 |

价格仅记录在证据文件，不进入发布 HTML。

---

## 4. 视频（每篇 2 条，均为同款第三方评测）

| 文章 | 视频 | 频道 | 内容 |
|---|---|---|---|
| 1500 | `IIu1rue2wP4` | Tammy McLeod Puzzler | "Testing the All4Jig jigsaw puzzle board #review" — 19:58，4,549 次观看，2024-11-04；章节：Unboxing the package / Assembling a puzzle on the board / Putting away the board；描述注明收到赠品，并点名该 listing |
| 1500 | `n84yUOdVsFI` | WTI | "ALL4JIG 1500 Pieces Rotating Puzzle Board \| POV \| Would you buy it?" — 15:45，87 次观看，2026-03-20；无章节，描述重复 listing 卖点 |
| 2000 | `OR3g2TZbqzA` | Molly Mangold | "ALL4JIG 2000 Piece Rotating Puzzle Board Review: Is It Worth It?" — 3:35，237 次观看，2026-11-10 |
| 2000 | `xUtcm3zte6o` | Mr Campbell Reviews | "ALL4JIG 2000 Piece Rotating Puzzle Board with 4 Drawers and Cover,28.5"x40.16" \| Fun Family Game" — 1:52，114 次观看，2026-10-13 |

均未超过 2 条上限（本轮按用户明确要求每篇嵌入 2 个视频）；标题、频道与视频页一致（oembed + watch 页核对）。缩略图本地化（1280×720），播放器为本地 facade（`yt-facade`），不点播不加载 YouTube iframe。
两篇 4 条视频都是对应尺寸的第三方评测：1500 两条对应 1500 款，2000 两条对应 2000 款。

---

## 5. 图片分配与图文匹配

### 1500（`public/images/reviews/all4jig-1500-piece-rotating-puzzle-board-review/`）

| 文件 | 来源（`.scratch/b33/`） | 内容 |
|---|---|---|
| hero.jpg | `hi/main-1500.jpg`（1500×1496） | 原始主图 |
| lead.jpg | hero 合成 | 1600×900 合成主图 |
| pick-1.jpg | `img-1500/…4e783d06…1464_600…` | 五档尺寸对照表（XS/S/M/M+/L） |
| pick-2.jpg | `img-1500/…b405bf04…1464_625…` | "Pressed with Care, Built to Last" 冷压工艺面板 |
| pick-3.jpg | 1500 图的桌前场景 | 书桌使用场景 |
| pick-4.jpg | 1500 图的猫打翻牛奶 | 盖板挡泼溅场景 |
| pick-5.jpg | 1500 图的沙发收纳 | 沙发下收纳场景 |
| video-1.jpg | `thumbs/IIu1rue2wP4-maxres.jpg` | 本地缩略图 |
| video-2.jpg | `thumbs/n84yUOdVsFI-maxres.jpg` | 本地缩略图 |

### 2000（`public/images/reviews/all4jig-2000-piece-rotating-puzzle-board-review/`）

| 文件 | 来源（`.scratch/b33/`） | 内容 |
|---|---|---|
| hero.jpg | `hi2000/75efae53.jpg`（500×500，upscale） | 原始主图 |
| lead.jpg | hero 合成 | 1600×900 合成主图 |
| pick-1.jpg | `img-2000/…1464_600…` | 四档尺寸对照表 |
| pick-2.jpg | `hi2000/…` | 整板 + 折叠支架 + 底部转盘环 |
| pick-4.jpg | `img-2000/…` | "Drawers!" 抽屉特写 |
| pick-5.jpg | `img-2000/…` | 餐桌使用场景 |
| pick-6.jpg | `img-2000/…` | 拼图进行中（斜角） |
| video-1.jpg | `thumbs/OR3g2TZbqzA-maxres.jpg` | 本地缩略图 |
| video-2.jpg | `thumbs/xUtcm3zte6o-maxres.jpg` | 本地缩略图 |

选图排除：无产品的生活场景横幅、纯文字品牌口号图、别款产品图、第三方配件列表。
2000 款素材分辨率受限：aplus-media 路线最高 ~500px，2000 的 hero 为 500×500 放大的结果。

---

## 6. 媒体分布（正文行扫描，占全文百分比）

```
all4jig-1500-piece-rotating-puzzle-board-review   14,833 chars  9 媒体（lead + 5 pick + 2 video + 1 CTA）
  gaps: 13.2 / 11.6 / 15.2 / 7.6 / 13.5 / 7.3 / 7.1 / 12.1  → 全部 > 6%，最小 7.1%

all4jig-2000-piece-rotating-puzzle-board-review   14,798 chars  8 媒体（lead + 5 pick + 2 video + 1 CTA）
  gaps: 14.1 / 17.2 / 10.9 / 6.7 / 13.2 / 7.3 / 6.8 / 10.6  → 全部 > 6%，最小 6.7%
```

校准：2000 稿中间一处曾低至 5.4%，通过补写「支架角度」段落与重排 pick-6 旁正文拉开到 6.7%；并删除了 2000 款一张未使用的图与两个放大切片。1500 稿通过补「盖板不是单独配件」段落从 4.8% 拉到 7.1%。

---

## 7. 事实要点与合规写法

- 两个 listing 的尺寸表相互矛盾：1500 的表列 5 档（含「Medium Plus 1500」），2000 的表列 4 档；2000 表写 41.34×29.69 in，而标题写 28.5"×40.16" — 两篇正文均点出这一冲突，让读者自行核验。
- 评级：两个 listing 现共用同一评级池 4.5★ / 10,243 条（抓取时）。主题计数：质量 1,621（1,461+/160−）、抽屉滑动 783（607/176）、喜爱 570、旋转 528（480/48）、尺寸 480（293/187）、性价比 487（362/125）、功能 643（615/28）、抽屉 421（392/29）。
- 负面要点如实写：抽屉没有限位、部分收货时转盘破损、表面起波浪、尺寸写的是整桌而非工作区、盖板偏薄。
- 品牌宣称（新西兰松木、冷压粘合、360° Lazy Susan、五秒收纳）以「品牌宣称」口径引用，不作独立测试背书。
- 两篇开头均有「We have not used it … not a hands-on test」明确声明无上手实测。
- 未使用 `## Who should skip it`，统一为 `## One thing to confirm before you buy`。
- 均含 `## Sources cited in this article`（访问时间 2026 年 12 月）。

---

## 8. 构建与部署

```
npm run build → 成功（dist/reviews 下 64 个目录，含 2 篇新增）
/reviews/all4jig-1500-piece-rotating-puzzle-board-review/index.html  32,914 bytes
/reviews/all4jig-2000-piece-rotating-puzzle-board-review/index.html  33,044 bytes
public/sitemap.xml  →  <loc> 从 79 增至 81
generate-og-images.py → 63 张 OG（原 61）+ og-default.png
```

改动文件：
- `src/content/reviews/all4jig-1500-piece-rotating-puzzle-board-review.md`
- `src/content/reviews/all4jig-2000-piece-rotating-puzzle-board-review.md`
- `src/data/articleImages.ts`（新增两条 slug → 图片目录映射）
- `public/images/reviews/all4jig-1500-piece-rotating-puzzle-board-review/`（9 个文件）
- `public/images/reviews/all4jig-2000-piece-rotating-puzzle-board-review/`（8 个文件）
- `public/og/all4jig-1500-piece-rotating-puzzle-board-review.png`、`public/og/all4jig-2000-piece-rotating-puzzle-board-review.png`
- `public/sitemap.xml`、`src/data/image-dimensions.js`、`.astro/astro/content.d.ts`

全局脚本顺带重生成的无关 OG（3 Resilia + 3 Seed）已回滚，未提交。

---

## 9. 索引提交

- 2026-12-31：用户已在 Google Search Console 的网址检查页，对两篇新文章各提交一次「请求编入索引」：
  - `https://sourcedreviews.com/reviews/all4jig-1500-piece-rotating-puzzle-board-review/`
  - `https://sourcedreviews.com/reviews/all4jig-2000-piece-rotating-puzzle-board-review/`
- 提交前 GSC 状态：两页均为「网址尚未收录到 Google / Google 无法识别此网址」。
- `public/sitemap.xml` 已包含该两条 URL（`<loc>` 81 条），live 站点与 sitemap 均已核验 200。
