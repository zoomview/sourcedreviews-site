# Dr. Matthew 联盟任务证据报告

生成时间：2026-12-05（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：三篇单品评测（益生菌＋益生元 / 甘氨酸镁助眠冲剂 / 女性皮质醇配方）。

---

## 1. 三个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

三条均返回 HTTP 302，**全部落在 `/dp/` 单品页**。

| 短链 | 302 落地对象 | 确认身份 | 评分条数 |
|---|---|---|---|
| `d5qmk8pvnq0ep3m6` | ASIN `B06XKZ1274` | Dr. Matthew 益生菌＋益生元复合配方 | 1,474 |
| `0zn8qsd5j6xbczre` | ASIN `B0FGPFVFYZ` | Dr. Matthew 甘氨酸镁助眠冲剂 | 57 |
| `bh47m6k50f7fqpn6` | ASIN `B0GMC6SY3T` | Dr. Matthew 女性皮质醇配方 | 31 |

三条共享同一 maas 推广参数（`maas_adg_api_584401342163606043`，campaign `wyrd_65f5dd59ea2c763_5`）。

**关于"品牌页"**：任务原文写的是「两个单品页链接和一个品牌页」，但三条解析后**没有任何一条指向 `stores/page/`**，全部是 `dp/` 商品页。已向用户确认，用户选择「三个单品都写三篇」＋「这次先不放品牌 CTA」。因此三篇各只有 1 个 CTA，均为单品链接。落地地址与 ASIN 仅作证据，不出现在发布内容中。

---

## 2. 三篇文章与 CTA（构建产物实测）

```
dr-matthew-prebiotics-probiotics-review
  1. https://pwiz.co/go/d5qmk8pvnq0ep3m6     ← 单品（唯一 CTA）

dr-matthew-magnesium-sleep-powder-review
  1. https://pwiz.co/go/0zn8qsd5j6xbczre     ← 单品（唯一 CTA）

dr-matthew-cortisol-support-women-review
  1. https://pwiz.co/go/bh47m6k50f7fqpn6     ← 单品（唯一 CTA）
```

产物校验：三页 CTA 数量均为 1、href 与对应短链完全一致（`正确=True`），无第四个 pwiz 变体。

---

## 3. 零价格 / 零 ASIN / 零买家引语

| 检查项 | 益生菌 | 助眠镁 | 皮质醇 |
|---|---|---|---|
| `$` | 0 | 0 | 0 |
| ASIN 样式串 | 0 | 0 | 0 |
| `amazon.com` | 0 | 0 | 0 |
| 库存/奖项话术 | 0 | 0 | 0 |
| `Amazon Customer` 引语 | 0 | 0 | 0 |
| affiliate 披露段 | 1 | 1 | 1 |
| `<a class="cta">` | 1 | 1 | 1 |
| YouTube iframe | 0 | 0 | 0 |

内部见到的价格全部未进入正文。

---

## 4. 三款的事实清单（均取自 listing 原文与商品图）

### 益生菌＋益生元（B06XKZ1274）
- 共 **7 株**：L. gasseri、L. rhamnosus、L. plantarum、L. casei、B. longum、B. lactis、B. infantis
- 益生菌＋益生元＝合生元（synbiotic）
- 无需冷藏（listing 明示 no refrigeration required）
- 30 天装，Made in USA
- **⚠ 关键发现：瓶身标 5B CFU、外盒标 50B CFU，相差 10 倍**
- 正文写明的限制：CFU 数字在自家图上就是矛盾的，下单前必须去读 Supplement Facts 面板；7 株≠7 份证据，listing 未按菌株引用研究；无需冷藏不等于能耐高温

### 甘氨酸镁助眠冲剂（B0FGPFVFYZ）
- 甘氨酸镁为基底，另含 GABA、L-茶氨酸、芹菜素、缬草、柠檬香蜂草
- **不含褪黑素**（listing 明确标注 melatonin free）
- 粉剂，粉红柠檬水味；1 勺兑 8–12 oz 水，睡前 30–60 分钟
- 纯素、非转基因、宣称第三方检测
- 净重 7.09 oz
- 正文写明的限制：**未公布每勺的元素镁含量，也未公布每罐份数**；草本复配未给单项剂量；缬草对部分人有次日昏沉

### 女性皮质醇配方（B0GMC6SY3T）
- 90 粒素食胶囊，随早餐或午餐服用
- 成分图逐项标注剂量：
  - 肌醇 Myo-Inositol **1,000 mg**
  - KSM-66 南非醉茄 **300 mg**
  - L-茶氨酸 **100 mg**
  - 红景天 **100 mg**
  - 柠檬香蜂草 **100 mg**
  - 藏红花 **30 mg**
- 正文写明的限制：**31 条评分，样本极薄**；肌醇 1,000 mg 低于 PCOS 研究常用的 2–4 g；「cortisol reducer」这个说法比证据走得更远（皮质醇是正常激素，这些成分的证据在"压力感受"而非"可测量的激素下降"）；孕期哺乳期不适用；南非醉茄可能影响甲状腺激素

---

## 5. 三篇的分工（都围绕产品推广，不写无关内容）

三款是不同品类（肠道 / 睡眠 / 压力），各自独立成篇，不做横向凑数。每篇只抓一个真能决定买不买的点：

| | 核心决策点 | 最有用的信息 |
|---|---|---|
| 益生菌 | 菌株构成 + CFU 到底多少 | 7 株跨两个属；**瓶/盒 CFU 相差 10 倍需自行核对** |
| 助眠镁 | 无褪黑素意味着什么 | 甘氨酸镁是夜间用的对的形式；**未公布元素镁含量** |
| 皮质醇 | 剂量是否透明 | **六项成分逐项标了剂量**，可与研究区间对照 |

---

## 6. 视频（能对应的才放，没有就明说）

| 文章 | 视频 | 频道 | 播放 | 处理 |
|---|---|---|---|---|
| 益生菌 | `HJ_jycpjW0Q` | ProbioticsGuide.com | 778 | 对应型号，采用 |
| 助眠镁 | — | — | — | **未找到该型号的实拍评测**，正文写明「left the video slot empty」 |
| 皮质醇 | — | — | — | **未找到该型号的实拍评测**，正文写明「no third-party video review of this formula」 |

助眠镁搜到的多是 Dr. Berg、Huberman 等其他品牌；皮质醇只有一条 14 播放的可疑条目。均未采用——用别的产品的视频冒充本品，比不放视频更糟。

缩略图本地托管，`youtube.com/embed` iframe 计数为 0。

---

## 7. 图片：逐张看画面后再定位置

**采用（8 张，MD5 零重复）**

| 文章 | hero | pick-1 | pick-2 | 视频缩略图 |
|---|---|---|---|---|
| 益生菌 | 瓶身＋外盒（可见 5B 与 50B 两个数字） | 「Digestive Health & Immunity」带产品 | — | 1 |
| 助眠镁 | 紫罐正面 | 「Mix 1 scoop…30–60 min before bed」用法图 | — | — |
| 皮质醇 | 瓶身＋外盒 | 「6 well-researched ingredients」**逐项剂量图** | 「Take it with breakfast or lunch」用法图 | — |

**排除**

- 助眠镁 `918842`：「Wake Refreshed — Naturally」图上带 **Amazon Customer 五星引语**——本站不写买家引语，弃用
- 益生菌 `453cb1`、`ff9579`：纯图标／纯文字的益处列表，**画面里没有产品**
- 助眠镁 `695c96`、皮质醇 `8ba092`、`e0b783`：人物生活方式图，产品只是角落小物，对"这是什么产品"没有说明力

**图文对位**

- 益生菌：CFU 差异那条段落之后紧跟的正是**能同时看到瓶身 5B 与外盒 50B 的产品图**，图文互相印证
- 助眠镁：用法图放在「no melatonin 给你什么」之后，图上是冲调方法与五个属性标记
- 皮质醇：剂量图放在「cortisol 这个词需要谨慎」之后，因为那张图正是六个成分的毫克数

**间距**：`+27/+8`、`+29`、`+34/+6`（%），全部 `tight=0`，任意两件素材不小于 6% 页长。

- lead.jpg 由 `build-hero-composites.py` 生成（1600×900）
- 全局脚本顺带重生成的 6 个无关 OG 已回滚

---

## 8. 构建与部署

```
npm run build → 成功，三个新路由生成
/reviews/dr-matthew-prebiotics-probiotics-review/index.html     25,571 bytes
/reviews/dr-matthew-magnesium-sleep-powder-review/index.html    25,921 bytes
/reviews/dr-matthew-cortisol-support-women-review/index.html    26,042 bytes
```

日期表按 WOLFBOX 那次的教训处理：插入前给前一行补尾逗号，`node --check` 返回 SYNTAX OK 再构建。

部署：提交 `0e8f07c` 推送后轮询，前 3 次 404，第 4 次三页转 200。

---

## 9. 未解决项

1. **益生菌的 CFU 到底是 5B 还是 50B 无法从图判断**。瓶身与外盒两个数字并存，正文已明确要求下单前读 Supplement Facts 面板，不替读者猜。
2. **助眠镁的元素镁含量未公布**，正文已指出这是比较与剂量判断的关键缺口。
3. **助眠镁与皮质醇都没有对应型号的第三方评测**，两篇都在正文里写明，没有用别的产品凑视频。
4. 三款的完整五点描述仅部分取到（Amazon 对本机 curl 返回 500，改用浏览器渲染读取）。
