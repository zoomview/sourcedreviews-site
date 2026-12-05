# SHOKZ 联盟任务证据报告

生成时间：2026-12-05（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：三篇单品评测（OpenRun Mini / OpenRun Pro / OpenFit Pro），品牌页不单独成文。

---

## 1. 四个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

四条均返回 HTTP 302。落地地址仅用于确认商品身份，**不出现在发布 CTA 中**。

| 短链 | 302 落地对象 | 确认身份 |
|---|---|---|
| `ej5xw75gr85c53ef` | store/page `28159495-E54C-46D5-BF8F-E673512F4C0D` | SHOKZ 品牌店铺页 |
| `mwzwrsc0thk36h02` | ASIN `B0GH3Q1JP3` | SHOKZ OpenRun Mini 骨传导耳机（双支装，蓝色） |
| `ngek598hjvhr30ah` | ASIN `B09BVXT8TJ` | SHOKZ OpenRun Pro 骨传导耳机（黑色） |
| `6vkg8k0m3v22pg7m` | ASIN `B0FYCH5HZB` | SHOKZ OpenFit Pro 开放式耳塞（黑色） |

三条单品共享同一 maas 推广参数（`maas_adg_api_582366218564361552`），merchant `A2DU2GR8JRRKFW`。三款同品牌，构成一套开放式音频产品线，正文互相内链。

---

## 2. 三篇文章与 CTA 顺序（构建产物实测）

```
shokz-openrun-mini-review
  1. https://pwiz.co/go/mwzwrsc0thk36h02     ← 单品（在前）
  2. https://pwiz.co/go/ej5xw75gr85c53ef     ← 品牌（在后）

shokz-openrun-pro-review
  1. https://pwiz.co/go/ngek598hjvhr30ah     ← 单品（在前）
  2. https://pwiz.co/go/ej5xw75gr85c53ef     ← 品牌（在后）

shokz-openfit-pro-review
  1. https://pwiz.co/go/6vkg8k0m3v22pg7m     ← 单品（在前）
  2. https://pwiz.co/go/ej5xw75gr85c53ef     ← 品牌（在后）
```

产物校验：三页 CTA 顺序均为「单品→品牌」，`顺序正确: True`；去重后的 pwiz 目标仅上述四个，无第五个变体。品牌页未单独成文。

---

## 3. 零价格 / 零 ASIN / 零库存话术

| 检查项 | mini | pro | fitpro |
|---|---|---|---|
| `$` | 0 | 0 | 0 |
| `amazon.com` | 0 | 0 | 0 |
| ASIN 样式串 | 0 | 0 | 0 |
| 库存/奖项话术 | 0 | 0 | 0 |
| affiliate 披露段 | 1 | 1 | 1 |
| `<a class="cta">` | 2 | 2 | 2 |

内部见到的价格（Mini 双支装 259.90、Pro 109.95、OpenFit Pro 249.95）全部未进入正文。

---

## 4. 三款的事实清单（均取自 listing 原文）

### OpenRun Mini（B0GH3Q1JP3）
- 骨传导，第 8 代，开放式
- IP67 防水防汗（明确不适合游泳），有潮气检测提醒
- 8 小时播放；10 分钟快充给约 1.5 小时
- 内置麦克风，含 SHOKZ 头带
- 磁吸充电（另有 USB-C 版本）
- 提供 Mini / Standard 两种尺码；此链接为**双支装**
- 正文写明的限制：Mini 是「同款短 12 mm 的带子」，不是廉价版；IP67 不等于游泳；无充电盒

### OpenRun Pro（B09BVXT8TJ）
- 骨传导，第 9 代 + SHOKZ TurboPitch
- 29 g，钛合金环抱框架
- **IP55**（低于 Mini 的 IP67）
- 10 小时播放；5 分钟快充给约 1.5 小时
- 阻抗 8.5 ohm；磁感应充电；内置麦克风
- 22,596 条评分；提供 Standard / Mini 尺码
- 正文写明的限制：「rich bass」是相对骨传导而言；IP55 比更便宜的型号低；需确认买的是 Pro 而非 Pro 2

### OpenFit Pro（B0FYCH5HZB）
- 开放式耳塞（**不是骨传导**），耳挂式
- 11 × 20 mm 双振膜；Dolby Atmos 优化；Shokz SuperBoost
- DirectPitch 3.0 防漏音
- Open-Ear Noise Reduction（耳道自适应算法），5 个 EQ 预设 + 2 个自定义
- 三麦克风 AI 降噪，宣称降低背景噪音最高 99.4%，风噪控制至 25 km/h
- 蓝牙 6.1，MultiPoint 双设备
- 最长 50 小时（含充电盒）；IP55
- 镍钛合金耳挂 + Ultra-Soft Silicone 2.0
- 1,329 条评分
- 正文核心：**「开放式」与「降噪」是概念矛盾**，写清它降的是音频路径的噪音、不是把房间消掉

---

## 5. 视频（每篇 ≤2，均为同款第三方评测）

| 文章 | 视频 | 频道 | 发布日 | 时长 | 播放 |
|---|---|---|---|---|---|
| Mini | `5yaGn3vNEcg` | Danny Pops | 2024-10-13 | 35s | 302,921 |
| Mini | `SFpMt2xM_Fk` | TrailSage | 2022-11-17 | 563s | 89,473 |
| Pro | `M3xrcsCGnSY` | DesFit | 2022-01-06 | 373s | 407,975 |
| OpenFit Pro | `6cuUmsl3dZg` | This is Tech Today | 2026 | — | 540,053 |

Mini 篇配两条是有意的：一条 35 秒讲**怎么量尺码**（这是买 Mini 唯一的决策点），一条长测评讲实际使用。Pro 篇用 DesFit（体育音频测评，实测而非描述）。OpenFit Pro 篇用音频工程师视角，标题本身就问「开放式到底能不能降噪」，正好对应正文要拆解的那一点。

未采用：品牌官方频道；以及搜索结果里混入的 **OpenRun Pro 2** 相关视频（`LPk_9gPdUog`、`gzEWV09mfAY`）——那是下一代产品，与本次链接的 OpenRun Pro 不是同一款。

缩略图全部本地托管（1280×720），点击才加载，产物中 `youtube.com/embed` iframe 计数为 0。

---

## 6. 图片分配（9 个文件，MD5 零重复）

| 槽位 | Mini | Pro | OpenFit Pro |
|---|---|---|---|
| hero.jpg | 700×327（裁自原图左耳） | 1114×499 | 1011×1500 |
| pick-1.jpg | — | 800×600 | — |
| pick-2.jpg | — | 1464×600 | — |
| 视频缩略图 | 2 张 | 1 张 | 1 张 |

- OpenRun Mini 原图是 1500×327 的宽扁条（双支并排），裁左耳一侧成 700×327 才适合做首图
- lead.jpg 由 `build-hero-composites.py` 生成（1600×900：61 / 55 / 50 KB）
- OG 由 `generate-og-images.py` 生成（1200×630：261 / 242 / 293 KB）
- 全局脚本顺带重生成的 6 个无关 OG（3 Resilia + 3 Seed）已回滚

---

## 7. 构建

```
npm run build → 成功，三个新路由生成
/reviews/shokz-openrun-mini-review/index.html    27,765 bytes
/reviews/shokz-openrun-pro-review/index.html     26,831 bytes
/reviews/shokz-openfit-pro-review/index.html     26,877 bytes
```

日期表按上次的教训处理：插入前先检查前一行是否有尾逗号，插入后 `node --check` 通过再构建（上次 WOLFBOX 就是因为漏逗号导致云端构建失败、持续 404）。本次 `node --check` 返回 SYNTAX OK。

---

## 8. 未解决项

1. **OpenRun Mini 的评分条数未取到**。页面抓取未呈现该数字，因此正文没有引用评分数量，避免编造。
2. **OpenFit Pro 视频的发布日期未取到**。YouTube 对该条返回反爬校验，元数据取不到，正文只写年份（2026），不放具体日期。
3. 三款的完整五点描述仅部分取到（Amazon 对本机 curl 已返回 500，改用浏览器渲染读取，部分段落被去重），正文所用规格均来自已读到的字段与规格表。
4. OpenRun Mini 与 OpenFit Pro 各只有 1 张可用商品图，因此这两篇的媒体为「首图 + 视频」，未硬凑图片。
