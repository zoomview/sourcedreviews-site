# WOLFBOX 联盟任务证据报告

生成时间：2026-12-04（Asia/Shanghai）
仓库：`C:/review/sourcedreviews-site/`
生产站：https://sourcedreviews.com/
本次产出：三篇单品评测（G840S / MV24A / MF200），品牌页不单独成文。

---

## 1. 四个 pwiz.co 短链的跳转映射（发布前核验，仅作证据）

四条均返回 HTTP 302。落地地址仅用于确认商品身份，**不出现在发布 CTA 中**。

| 短链 | 302 落地对象 | 确认身份 |
|---|---|---|
| `sej9yqx0kybwmkxv` | store/page `CFE0BA86-D6D8-49A6-ADF3-0A8DE64A88E6` | WOLFBOX 品牌店铺页 |
| `qmpyjdmge7854yyn` | ASIN `B0811Q28N6` | WOLFBOX G840S 12" 4K 后视镜行车记录仪 |
| `5fcsre0q58ntn941` | ASIN `B0DWRYJWKG` | WOLFBOX MV24A 4000A 应急启动电源 + 160PSI 充气泵 |
| `8z18few8sk87qsa5` | ASIN `B0FPMPBSLL` | WOLFBOX MF200 无线吹尘器 |

三条单品链接共享同一 maas 推广参数（`maas_adg_api_583998684602708158`），merchant `A2KR0J0CK34VOC`，与上一个 CYMULA 任务不属于同一推广账户。三个单品同品牌，构成一套车内/桌面器材，因此互相做了正文内链。

---

## 2. 三篇文章与 CTA 顺序（构建产物实测）

```
wolfbox-g840s-mirror-dash-cam-review
  1. https://pwiz.co/go/qmpyjdmge7854yyn     ← 单品（在前）
  2. https://pwiz.co/go/sej9yqx0kybwmkxv     ← 品牌（在后）

wolfbox-mv24a-jump-starter-review
  1. https://pwiz.co/go/5fcsre0q58ntn941     ← 单品（在前）
  2. https://pwiz.co/go/sej9yqx0kybwmkxv     ← 品牌（在后）

wolfbox-mf200-air-duster-review
  1. https://pwiz.co/go/8z18few8sk87qsa5     ← 单品（在前）
  2. https://pwiz.co/go/sej9yqx0kybwmkxv     ← 品牌（在后）
```

三条单品短链在各自文章中出现 1 次；品牌短链在三篇各出现 1 次。产物中去重后的 `pwiz.co/go/` 目标仅上述四个，无第五个变体。品牌页未单独成文。

---

## 3. 零价格 / 零 ASIN / 零库存话术

| 检查项 | g840s | mv24a | mf200 |
|---|---|---|---|
| `$` | 0 | 0 | 0 |
| `amazon.com` | 0 | 0 | 0 |
| ASIN 样式串 `B0[A-Z0-9]{8}` | 0 | 0 | 0 |
| 库存/奖项话术 | 0 | 0 | 0 |
| affiliate 披露段 | 1（模板） | 1（模板） | 1（模板） |
| `<a class="cta">` | 2 | 2 | 2 |

创作过程中内部看到的价格（G840S 侧 129.99/139.99、MV24A 侧 139.99/119.99 及各尺码差价）全部未进入正文。

---

## 4. 三款的事实清单（均取自 listing 原文）

### G840S（B0811Q28N6）
- 12" 触屏，前摄 4K UHD 2160p，后摄 1080p
- 170° 视场角；宣称可视面积约为标准后视镜 1.5 倍
- 5.8GHz WiFi + 外置 GPS 天线，WOLFBOX App（iOS/Android）
- 随附 32GB 存储卡；镜面卡扣安装；颜色黑；适用 Bus/Car/Minivan/Truck
- 页面显示 15,111 条评分
- 正文写明的限制：后摄仅 1080p；停车监控需另购硬接线套件；32GB 在 4K 下很快写满

### MV24A（B0DWRYJWKG）
- 88.8Wh 锂电，12V，峰值 4000A
- 宣称可启动 10L 汽油 / 6L 柴油
- 160PSI 充气泵；65W 快充
- 尺寸 2.16"D × 5.28"W × 9.39"H
- 适用 ATV / 割草机 / 摩托 / 轿车 / 踏板车 / 雪地车 / UTV
- 随附搭电线、LED 灯
- 页面显示 2,557 条评分
- 正文写明的限制：**4000A 是峰值而非启动电流**；88.8Wh 只够数次搭电；160PSI 是压力不是速度；未公布空压机占空比；低温衰减

### MF200（B0FPMPBSLL）
- 22.2Wh **可拆换电池**，Type-C 充电约 2.5 小时，可单独充电池
- 最低档位宣称最长 100 分钟
- 峰值风量 87.5 m/s，无刷电机，三档调速
- 4 个风嘴 + 2 把刷子 + 收纳袋；380g；3.8"W × 7"H
- 页面显示 1,516 条评分
- 正文写明的限制：100 分钟是最低档；87.5 m/s 是峰值；无噪音/占空比数据；只吹不吸

---

## 5. 视频（每篇 ≤2，全部为同款第三方评测）

| 文章 | 视频 | 频道 | 发布日 | 时长 | 播放 | 性质 |
|---|---|---|---|---|---|---|
| G840S | `Ym8Fuyxho34` | STeamReviews | 2023-09-18 | 260s | 309,883 | 开箱+安装+实拍 |
| G840S | `Xtf0aphGvP8` | Vortex Radar | 2025-11-13 | 409s | 29,897 | **批评视角**，非赞助 |
| MV24A | `xgD05FuF3Xw` | Silver Cymbal | 2025-03-30 | 435s | 124,753 | 实机测试 |
| MF200 | `cxjM6jJdgPk` | Handy Homestead Reviews | 2025-11-01 | 456s | 71,085 | 与上代 MF100 对比实测 |

G840S 有意配了一条正面、一条负面：这个品类的核心争议是「用屏幕取代光学后视镜」是否可接受，只放好评会失真。Vortex Radar 那条正是从雷达/记录仪专业角度批评该形态，正文据此写出了「失去后视镜」这一最关键的权衡。

未采用的候选：品牌官方频道 `ygB_BaMzVro`（WOLFBOX Official，属厂商自述）；Project Farm 的两条（`X_ncYXk1cP4`、`AXXuWL3l5qo`）虽播放量最高，但测评对象是品类而非这三款具体型号，按「优先同款」原则不采用。

缩略图全部本地托管（1280×720），页面用站内 `yt-facade` 点击加载，产物中 `youtube.com/embed` iframe 计数为 **0**。

---

## 6. 图片分配（8 个文件，MD5 零重复）

| 槽位 | G840S | MV24A | MF200 |
|---|---|---|---|
| hero.jpg | 主图 1478×1331 | 主图 1500×1449 | 主图 1464×1500 |
| pick-1.jpg | — | A+ 图 1464×625 | A+ 图 1464×600 |
| pick-2.jpg | — | A+ 图 1219×500 | A+ 图 1464×625 |
| 视频缩略图 | 2 张 1280×720 | 1 张 | 1 张 |

- lead.jpg 由 `scripts/build-hero-composites.py` 生成（1600×900：116 / 120 / 101 KB）
- OG 由 `scripts/generate-og-images.py` 生成（1200×630：361 / 353 / 377 KB）
- 全局脚本顺带重生成的 6 个无关 OG 文件（3 Resilia + 3 Seed）已回滚
- 媒体在正文中的位置：G840S 首屏 hero → 中段视频 1 → 后段视频 2；MV24A/MF200 首屏 hero → 前段 pick-1 → 中段 pick-2 → 后段视频。三篇均跨全文分布，未集中。

---

## 7. 构建与部署

```
npm run build → 成功，三个新路由生成
/reviews/wolfbox-g840s-mirror-dash-cam-review/index.html   28,194 bytes
/reviews/wolfbox-mv24a-jump-starter-review/index.html      27,439 bytes
/reviews/wolfbox-mf200-air-duster-review/index.html        26,704 bytes
```

产物核验：各 1 条披露、2 个 CTA（单品在前、品牌在后）、三篇互相内链、JSON-LD 正常、sitemap 新增 3 条。日期表手工加入三条 `wolfbox-*-review` → `2026-12-04`，未整跑 `refresh-dates`，避免带入无关 roundup 的日期变更。

---

## 8. 未解决项

1. **星级均值未取到**。三款的评分条数（15,111 / 2,557 / 1,516）已核实，但页面星级数值未在抓取结果中稳定呈现，因此正文只写评分条数，不写「几点几星」，避免编造。
2. 三款的五点描述仅取到部分条目（Amazon 对本机 curl 现已全面返回 500），正文所用规格均来自已抓到的 listing 字段与规格表，未补写未验证的卖点。
3. G840S 仅取到 1 张主图，未取得完整图库，因此该篇媒体为 hero + 2 条视频，未强凑图片。

---

## 9. 发布后的故障与修复：一次差点静默失败的部署

第一次推送（`dac880b`）后，三条 URL 持续 404 达四分钟以上，而上一轮已上线的 CYMULA 页面仍正常 200，说明站点本身没挂、只是这次构建产物没上去。

根因：向 `src/data/article-updates.js` 插入三条 wolfbox 记录时，**前一行的末尾本来没有逗号**（它是原文件的最后一项），插入后语法变成非法 JS：

```js
"ulike-reglow-lite-led-mask-review": "2026-12-02T00:00:00.000Z"   ← 缺逗号
"wolfbox-g840s-mirror-dash-cam-review": "2026-12-04T00:00:00.000Z",
```

`node --check` 直接报 `SyntaxError: Unexpected string`。Cloudflare 构建因此失败，部署没有产出，所以一直是 404。

修复：补上逗号（提交 `e63edb4`），本地 `node --check` 通过后再推送。重新部署后第 4 次轮询（约 1 分钟内）三页转 200。

**教训**：这类「生成文件手工插入」的操作，插入点前一行是否有尾逗号必须显式检查；本地只跑 `npm run build` 不够——那次构建恰好没有被 grep 到输出，看起来像成功。正确做法是先 `node --check` 再 build。

---

## 10. GSC 索引请求状态与每日配额（2026-12-05 更新）

属性：`https://sourcedreviews.com/`（域名级）。

| # | URL | 结果 |
|---|---|---|
| 1 | `/reviews/wolfbox-g840s-mirror-dash-cam-review/` | **REQUESTED**，绿色横幅，opaque id `MxJmL62AAeZHf6dTlxlgSQ` |
| 2 | `/reviews/wolfbox-mv24a-jump-starter-review/` | 未成功：检查页可载入、点击到位，但 Google 返回临时错误，重试后配额用尽 |
| 3 | `/reviews/wolfbox-mf200-air-duster-review/` | 同上 |

**窗口几何已经修正到位**（这一点此前判断有误，现更正）：Chrome 原先为 3747×2160，按标定调到 **1561×2190，实测 `GEOMETRY_OK`**（`.scratch/gscwin.ps1 -Resize`）。修正后脚本能正常导航、测量并点击到「请求编入索引」，不再出现坐标落空。

真正的阻塞有两层，都不是本地的：

1. 点击后 Google 返回弹窗「糟糕！出了点问题 —— 提交您的索引编制请求时出现了问题。请稍后重试。」（截图 `.scratch/shots/wolfbox4/*.post.png`）。这是服务端临时错误。
2. 反复重试触发了 GSC 每日配额：「抱歉！我们无法处理这项请求，因为您今天已经超出了每日配额。请明天再尝试提交此网址。」

当天配额消耗：CYMULA 两条 + WOLFBOX G840S 一条 + MV24A/MF200 的多次重试。配额按自然日重置，**明天可补提交这两条**。

---

## 11. 站点地图状态（已更新，且 GSC 已登记）

| 项 | 值 |
|---|---|
| 本地 `public/sitemap.xml` | 含 3 条 wolfbox，`lastmod 2026-12-04` |
| 生产 `https://sourcedreviews.com/sitemap.xml` | **69 条 URL**（其中 54 条 review），近 5 篇新页面全部在内 |
| 是否随文章一起提交 | 是，在 `dac880b` 中一并更新 |
| GSC 登记状态 | 已登记 `/sitemap.xml`，类型「站点地图」，上次读取 **2026年12月1日**，状态「成功」，已提交网址 **59** |
| 差异原因 | GSC 上次读取是 12 月 1 日（59 条），早于这 5 篇新页面上线，所以检查页显示「未检测到任何引荐站点地图」 |

结论：sitemap 文件本身已更新、线上可访问、GSC 也已登记，只是 **GSC 尚未重新读取**。等它下次读取即可；两条没提交成功的 URL 在 sitemap 里，不需要额外操作也会被发现。
