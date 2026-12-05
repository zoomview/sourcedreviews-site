# Tineco 联盟任务证据报告

生成时间：2026-12-05（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：两篇单品评测（Floor ONE Stretch S6 / Floor ONE S6 Master），品牌页不单独成文。

---

## 1. 三个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

三条均返回 HTTP 302。

| 短链 | 302 落地对象 | 确认身份 |
|---|---|---|
| `dsf6s7pc7zbt8a30` | ASIN `B0CVXLXGRP` | Tineco Floor ONE Stretch S6 无线洗地机 |
| `4t2waq1yrk3r0nh5` | ASIN `B0FX9CDKGB` | Tineco Floor ONE S6 Master 无线洗地机 |
| `t8zcefvhdvssm5qw` | store/page `58E263A1-9C2B-4B57-86E7-567A0CCB3773` | Tineco 品牌店铺页 |

三条共享同一 maas 推广参数（`maas_adg_api_582909832347807043`）。落地地址仅用于确认商品身份，**不出现在发布 CTA 中**。

---

## 2. 两篇文章与 CTA 顺序（构建产物实测）

```
tineco-floor-one-stretch-s6-review
  1. https://pwiz.co/go/dsf6s7pc7zbt8a30     ← 单品（在前）
  2. https://pwiz.co/go/t8zcefvhdvssm5qw     ← 品牌（在后）

tineco-floor-one-s6-master-review
  1. https://pwiz.co/go/4t2waq1yrk3r0nh5     ← 单品（在前）
  2. https://pwiz.co/go/t8zcefvhdvssm5qw     ← 品牌（在后）
```

产物校验：两页 `顺序正确: True`，去重后的 pwiz 目标仅上述三个，无第四个变体。品牌页未单独成文。

---

## 3. 零价格 / 零 ASIN / 零库存话术

| 检查项 | Stretch S6 | S6 Master |
|---|---|---|
| `$` | 0 | 0 |
| `amazon.com` | 0 | 0 |
| ASIN 样式串 | 0 | 0 |
| 库存/奖项话术 | 0 | 0 |
| affiliate 披露段 | 1 | 1 |
| `<a class="cta">` | 2 | 2 |

内部见到的价格（Stretch S6 侧 259.00 起、S6 Master 侧 289.00，及各档变体差价）全部未进入正文。

---

## 4. 两款的事实清单（均取自 listing 原文）

### Floor ONE Stretch S6（B0CVXLXGRP）
- 180° 平躺，机身压缩至 **5.1 英寸**
- Tineco HyperStretch Technology；**三腔脏水分离**（脏水不接触电机，平躺时仍保持吸力）
- FlashDry 自清洁：**158℉** 清水冲洗管路与滚刷，密封热风干燥，滚刷双向旋转
- **40 分钟**续航
- 双边沿清洁；轻量化；HEPA 滤网
- 适用硬地板／硬木／复合地板／多表面；电池供电
- **1,380 条评分**
- 正文写明的限制：自清洁不等于免维护（仍要倒污水箱）；40 分钟是理想值；5.1 英寸不等于零，要量家具离地高度；只适用硬地板

### Floor ONE S6 Master（B0FX9CDKGB）
- **20,000 Pa** 吸力
- **45 分钟**续航（静音模式），升级袋式电池
- FlashDry 自清洁：**185℉** 热水 + 热风
- **DualBlock 防缠绕**：梳齿刮条 + 平刮条双刮条
- 180° 平躺，压缩至 **4 英寸**
- 双边沿清洁；HEPA 滤网；硬地板；电池供电
- **51 条评分**
- 正文写明的限制：45 分钟是静音模式；评分基数远小于 Stretch S6；只适用硬地板；耗材需从 Tineco 购买

---

## 5. 两篇的分工（都围绕产品推广，不写无关内容）

两款都是无线洗地机，所以按**买哪一台**分工，而不是重复描述：

| | Stretch S6 | S6 Master |
|---|---|---|
| 主张 | 5.1 英寸平躺 + 三腔脏水分离解决"家具底下够不到" | 同价位最高的规格：吸力、续航、最薄、最热自清洁、防缠绕 |
| 关键取舍 | 自清洁 158℉、40 分钟 | 185℉、45 分钟、4 英寸、DualBlock |
| 主要风险 | 平躺不等于零高度，要量 | **51 条评分 vs 1,380**，样本极小 |
| 结论指向 | 家具离地低、硬地板为主 | 想要规格最大化且能接受薄样本 |

两篇互相内链，且在正文里各自点名对方的适用场景，不构成互相矛盾。

---

## 6. 视频（每篇 ≤2，均标明型号范围）

| 文章 | 视频 | 频道 | 发布日 | 时长 | 播放 |
|---|---|---|---|---|---|
| Stretch S6 | `X_UJXqYkVCI` | The French Glow | 2024-04-29 | 1271s | 81,896 |
| Stretch S6 | `r3qrDLPYWXI` | Erin Lawrence | 2024-09-13 | 501s | 94,552 |
| S6 Master | `vzlzp3MQO7M` | The French Glow | 2024-04-28 | 621s | 68,787 |

**必须说明的一处**：Stretch S6 那两条是**对应型号**的实拍评测。S6 Master **没有**专门的第三方评测，所以我用的是同一频道的「Floor One S6」评测，并在图注里写明「covers the S6, not the S6 Master variant」，正文也重复了一次，不冒充成 Master 的实测。

缩略图全部本地托管（1280×720），点击才加载，两页 `youtube.com/embed` 计数为 0。

---

## 7. 图片：逐张看画面后再定位置（本轮的硬要求）

先把两个 listing 的全部候选图拼成对照图逐张看过，再决定用哪张、放哪一节。

**采用（6 张，MD5 零重复）**

| 槽位 | Stretch S6 | S6 Master |
|---|---|---|
| hero | 白底产品图（机身 + 备用滚刷 + 清洁液） | 白底产品图（机身 + 备用滚刷 + 清洁液） |
| pick-1 | 「20000 Pa Powerful Suction」实拍（狗、地板、三类脏污小图） | 「FlashDry Self-Cleaning System」五宫格（平躺／自清洁／20kPa／45 分钟／双边沿） |
| pick-2 | — | 「Tangle-Free Cleaning」防缠绕对比（缠绕 vs 不缠绕小图） |
| 视频缩略图 | 2 | 1 |

**排除（画面与推广目标无关，或触碰规则）**

- `e0178b9a`：「Clean Less, Live More」红毯＋购物车＋狗的品牌横幅，**画面里没有产品**
- `8ecd7b25`：「WORLD'S No.1 WET DRY VACUUM CLEANER BRAND / 4 YEARS IN A ROW / 24 Million*」市占率主张
- `b7debdee`：奖项墙（reddot / CES / CNN / Forbes 等）＋"As Featured in"
- `676a9d6a`：Tineco 文字 logo

**图文对位关系**

- Stretch S6：吸力图放在「Suction and the messes it is aimed at」；两条视频放在「What two hands-on reviews found」
- S6 Master：五宫格放在「What the S6 Master actually is」规格表之后（它本身就是五合一功能总览）；防缠绕图放在「The anti-tangle design is the quiet standout」；视频放在「What the independent review covers」

**间距**：两篇的媒体位置分别为 `7 / 28 / 36 / 44`（%）与 `7 / 22 / 34 / 42`（%），相邻最小间距 8%，`tight=0`。

- lead.jpg 由 `build-hero-composites.py` 生成（1600×900：80 / 81 KB）
- OG 由 `generate-og-images.py` 生成（1200×630）
- 全局脚本顺带重生成的 6 个无关 OG（3 Resilia + 3 Seed）已回滚

---

## 8. 构建与部署

```
npm run build → 成功，两个新路由生成
/reviews/tineco-floor-one-stretch-s6-review/index.html   27,067 bytes
/reviews/tineco-floor-one-s6-master-review/index.html    27,062 bytes
```

日期表按 WOLFBOX 那次的教训处理：插入前先给前一行补尾逗号，插入后 `node --check` 返回 SYNTAX OK 再构建。

部署：提交 `aabb294` 推送后轮询，前 5 次 404，第 6 次（约 2 分钟）两页转 200。

---

## 9. 未解决项

1. **S6 Master 无对应型号的第三方评测**，只有 S6 的评测，已在正文与图注两处标明范围，不冒充。
2. **星级均值未取到**，页面只呈现条数（1,380 / 51），正文只写条数不写星值。
3. Stretch S6 的「20,000 Pa」来自该 listing 自己的 A+ 图，正文按"listing 的图给出 20000 Pa"归因，不是第三方实测。
4. 两款的完整五点描述仅部分取到（Amazon 对本机 curl 返回 500，改用浏览器渲染读取）。
