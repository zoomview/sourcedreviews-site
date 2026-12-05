# Organics Ocean 联盟任务证据报告

生成时间：2026-12-05（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（Better D3+K2 / Better Black Seed Oil），品牌页不单独成文。

---

## 1. 三个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

三条均返回 HTTP 302。

| 短链 | 302 落地对象 | 确认身份 |
|---|---|---|
| `c40n1bryc2w727qa` | ASIN `B0FH616DNQ` | Organics Ocean Better D3+K2，30 粒软胶囊 |
| `zr8njzmb74h0dy56` | ASIN `B0DQ3774GD` | Organics Ocean Better Black Seed Oil，30 粒软胶囊 |
| `qhg5zxn9t7mqe29m` | store/page `91FB0F3F-7ADE-4A24-9FB0-AF36FE22CE6A` | Organics Ocean 品牌店铺页 |

三条共享同一 maas 推广参数（`maas_adg_api_577470983125530219`）。落地地址仅用于确认商品身份，**不出现在发布 CTA 中**。

---

## 2. 两篇文章与 CTA 顺序（构建产物实测）

```
organics-ocean-better-d3-k2-review
  1. https://pwiz.co/go/c40n1bryc2w727qa     ← 单品（在前）
  2. https://pwiz.co/go/qhg5zxn9t7mqe29m     ← 品牌（在后）

organics-ocean-better-black-seed-oil-review
  1. https://pwiz.co/go/zr8njzmb74h0dy56     ← 单品（在前）
  2. https://pwiz.co/go/qhg5zxn9t7mqe29m     ← 品牌（在后）
```

产物校验：两页 `顺序=True`（2 个 CTA，单品在前、品牌在后），去重后的 pwiz 目标仅上述三个，无第四个变体。品牌页未单独成文。

---

## 3. 零价格 / 零 ASIN / 零库存话术

| 检查项 | D3+K2 | Black Seed Oil |
|---|---|---|
| `$` | 0 | 0 |
| `amazon.com` | 0 | 0 |
| ASIN 样式串 | 0 | 0 |
| 库存/奖项话术 | 0 | 0 |
| affiliate 披露段 | 1 | 1 |
| `<a class="cta">` | 2 | 2 |
| 视频 facade | 2 | 1 |
| YouTube iframe | 0 | 0 |

内部见到的价格（D3+K2 侧 30.60 起、黑种草籽油侧 39.99，及 3 瓶／6 瓶档差价）全部未进入正文。

---

## 4. 两款的事实清单（均取自 listing 原文）

### Better D3+K2（B0FH616DNQ）
- 软胶囊，每日 1 粒，30 粒＝30 天
- **3,000 IU** 藻源维生素 D3（素食）
- **50 mcg** 维生素 K2，形式为 **MenaQ7（MK-7）**
- 素食、非转基因、宣称无合成填充物
- 标签与 listing 均标「American D3 + Italian K2」（原料来源主张，非效力主张）
- **2,298 条评分**
- 正文写明的限制：3,000 IU 高于常规推荐量（约 600–800 IU）、低于成人耐受上限 4,000 IU，属「纠正性剂量」而非维持量；listing 未公开可读的 Supplement Facts 面板，剂量来自标题；「无合成填充物」不等于完整成分表；该页未声明第三方检测；与华法林等抗凝药有交互

### Better Black Seed Oil（B0DQ3774GD）
- 软胶囊，每日 1 粒，30 粒＝30 天
- **冷榨 Nigella sativa 油**
- **5% 百里醌（thymoquinone）＝每粒 26 mg**
- 素食软胶囊（非明胶）
- 宣称无防腐剂、**第三方检测**
- **1,133 条评分**
- 正文写明的限制：26 mg 百里醌与多数研究中「每日 1–3 克整油」不是同一剂量概念；「第三方检测」未说明检测项目；「无防腐剂」不等于完整成分表；与抗凝药、降压药、降糖药有交互，孕期哺乳期不适用

---

## 5. 两篇的分工（都围绕产品推广，不写无关内容）

两款品类不同，因此各自独立成篇，不做横向凑数：

| | D3+K2 | Black Seed Oil |
|---|---|---|
| 核心决策点 | **剂量（3,000 IU）与形式（藻源 D3 / MK-7）** | **标准化（5% / 26 mg）与素食软胶囊** |
| 最有用的信息 | 3,000 IU 在推荐量与上限之间的位置；藻源 D3 为什么能做成素食 | 26 mg 百里醌 ≠ 研究里的克级整油；第三方检测该问什么 |
| 主要风险 | 未测血就买高剂量；与抗凝药交互；面板不可读 | 剂量概念错位；药物交互；未公布检测报告 |

两篇互相内链，并各自在正文点名对方的适用场景。

---

## 6. 视频（每篇 ≤2，均为同款，已标注频道规模）

| 文章 | 视频 | 频道 | 发布日 | 时长 | 播放 |
|---|---|---|---|---|---|
| D3+K2 | `ujL3rZ6NoEI` | SuccessJax Finds | 2025-12-26 | 67s | 733 |
| D3+K2 | `KrQXEHpK1b8` | Brandon Tested | 2026-05-13 | 37s | 180 |
| Black Seed Oil | `LC6nU74RJ3c` | Bethany Barrow | 2026-09-27 | 65s | 132 |

三条都是**对应型号**的评测，但频道规模很小（132–733 播放）。正文已写明「small channels rather than large review outlets」，请读者按「owner impression」而非实验室检测看待。

Black Seed Oil 只找到 1 条对应评测，因此只放 1 条，没有用同品牌其他产品的视频凑数。

缩略图全部本地托管，点击才加载，两页 `youtube.com/embed` 计数为 0。

---

## 7. 图片：这个品牌的素材情况必须说明

先拼对照图逐张看过，结论是**只有两张产品图可用**。

**采用（每篇 3 件媒体）**

| 槽位 | D3+K2 | Black Seed Oil |
|---|---|---|
| hero | 瓶身正面图（浅色软胶囊，"BETTER D3 + K2"、"American D3 + Italian K2"、"30 SOFTGELS"） | 瓶身正面图（深琥珀软胶囊，"BETTER BLACK SEED OIL"、"5% Thymoquinone + Cold Pressed"、"30 SOFTGELS"） |
| pick-1 | 标签特写（裁自瓶身，2 倍放大） | 标签特写（裁自瓶身，2 倍放大） |
| 视频缩略图 | 2 | 1 |

**排除（4 张共用 A+ 图全部不用）**

| 图 | 内容 | 排除理由 |
|---|---|---|
| `7dd4df94` | "A Premium Wellness Service For Adults" + ocean logo + 淡植物背景 | 纯品牌横幅，**画面里没有产品** |
| `e2d94d5a` | "We Never Cut Corners. When it comes to your health, neither should you." | 纯文字品牌口号，无产品 |
| `2633a523` | "Better Fiber"（车前子壳／芦荟／奇异果） | **同品牌另一个产品**，放进本文会误导 |
| `984be868` | "Pure Magnesium Glycinate" | **同品牌另一个产品**，同上 |

两张 product-specific 图在两款 listing 上是**同一批共用素材**（MD5 校验确认相同），因此每篇只能各用其中一张产品图，不存在重复使用。

**图文对位**

- D3+K2：标签特写放在规格表之后（它展示的正是"American D3 + Italian K2"这行标签）；两条视频放在「What two independent reviews say」
- Black Seed Oil：标签特写放在讲 26 mg 剂量那节之后（标签上正是"5% Thymoquinone + Cold Pressed"）；视频放在「What the independent review says」

**间距**：D3+K2 为 `7 / 20 / 33 / 41`（%），Black Seed Oil 为 `8 / 31 / 40`（%），相邻最小间距 8%，`tight=0`。

- lead.jpg 由 `build-hero-composites.py` 生成（1600×900：81 / 83 KB）
- OG 由 `generate-og-images.py` 生成
- 全局脚本顺带重生成的 6 个无关 OG（3 Resilia + 3 Seed）已回滚

---

## 8. 构建与部署

```
npm run build → 成功，两个新路由生成
/reviews/organics-ocean-better-d3-k2-review/index.html        27,628 bytes
/reviews/organics-ocean-better-black-seed-oil-review/index.html 26,475 bytes
```

日期表按 WOLFBOX 那次的教训处理：插入前给前一行补尾逗号，插入后 `node --check` 返回 SYNTAX OK 再构建。

部署：提交 `3657afa` 推送后轮询，前 3 次 404，第 4 次两页转 200。

---

## 9. 未解决项

1. **D3+K2 的 Supplement Facts 面板未能读到**。listing 图库里没有可辨认的面板图，3,000 IU 与 50 mcg 来自产品标题，正文已明确说明这一点并要求读者下单前核对面板。
2. **两种产品的「第三方检测」范围不明**。黑种草籽油页声明第三方检测但未公布报告与检测项，正文已提示向卖家索取。
3. **对应评测频道规模很小**（132–733 播放），已如实标注，不当作独立实验室验证。
4. 两款的完整五点描述仅部分取到（Amazon 对本机 curl 返回 500，改用浏览器渲染读取）。
