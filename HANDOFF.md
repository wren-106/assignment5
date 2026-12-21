# HANDOFF · 交接与待补清单

> 状态（2026-12-21：首页 A 档编目层 + 成长页分层重排均已上线；初次上线 2026-12-20 晚）：**已上线** <https://wren-106.github.io/assignment5/>（仓库 `wren-106/assignment5`，`main` / 根目录）。首页索引重构（V7）、全站 PC / 移动端同构版式（V8）、个人介绍页改简历 + 真人证件照、作品集页精简、观察笔记跳转页均已完成并上线。**真人头像已补**（`images/persona/portrait.webp`，关于页右上角）。只剩两项人物信息待补（作业二截图、邮箱）与一项可选（OG 分享图），不是 bug。

## 一、待补两项 + 一项可选

| # | 缺什么 | 现在页面上怎么显示 | 补上后改哪里 |
| --- | --- | --- | --- |
| 1 | 作业二（观察笔记）截图 | **不设占位**：`index04.html` 是跳转页，打开即去 <https://wren-106.github.io/blog/>；作品集页画廊是 9 张截图（红楼梦 ×3 / 使用与满足 ×3 / 信息茧房 ×3），不含观察笔记 | 若想补：存 `images/works/02-notes/cover.webp`；在 `index02.html` 的 `.ring__stage` 里加一张 `<a class="plate" href="index04.html" draggable="false" data-name="观察笔记 · 封面" data-sub="作品 02 · 博客 · 4 栏目" aria-label="作品 02 观察笔记：封面"><span class="plate__frame"><img src="images/works/02-notes/cover.webp" alt="观察笔记首页截图" draggable="false"></span><span class="plate__cap"><b>02</b> 观察笔记 · 封面</span></a>`（结构照其它 9 张；圆点由 `works.js` 按牌数生成，2s 自动轮转自动纳入）；把 `.ring__count` 里的静态文本 `01 / 09` 改成 `01 / 10` |
| 2 | 邮箱 | 联系页写「Pending · 待装订」，**没有** mailto | 在 `index07.html` 找到 `Pending`，换成 `<a class="link" href="mailto:你的邮箱">你的邮箱</a>`；同步该页 meta description 与「邮箱 · 待装订」标签 |
| 3（可选） | OG 分享图 | 页面无 `og:image` | 做一张 1200×630 的 `images/og.webp`，在每页 `<head>` 加 `og:title` / `og:description` / `og:image` |

**已交付并接入**：
- 真人头像（2026-12-20）：`images/persona/portrait.webp`（149×216，≈3.5 KB，裁自本人简历图片右上角证件照），接在 `index01.html` 的 `.about-photo img`（右上角，宽 `clamp(64px, 8.28vw, 106px)`）。关于页原 AI 数字人形象已移除。
- 首页三状态动漫图 `images/persona/state-{intro,explore,create}.webp` 与开场视频 `images/intro/opening.mp4`（每次加载自动播放）。
- 四枚真实贴纸 `images/stickers/{camera,notebook,mouse,palette}.webp`（作品集页四张明信片四角）。
- `images/persona/persona-front.webp` / `persona-full.webp` / `persona-left.webp` 为 V5 遗留备用图，已无页面引用，可留可删。

## 二、2026-12-20～21 变更（已上线）

1. **首页 V7 索引重构**：删去书架、宣言带、统计数字、票根提示栏；只留 固定导航（首页 / 作品 / 成长）+ 唯一 H1「从观察到画面」+ 身份两行（`#identity`）+ 档案卡 + 人物状态无框 3D 轮播（4s）+ 站内索引三张票根卡（01 个人简介 → `index01.html` / 02 作品集 → `index02.html` / 03 个人成长 → `index08.html`）+ 页脚。开场动效改为**每次加载自动播放**（可跳过；减少动效跳过）。
2. **个人介绍页 `index01.html`**：按简历重写为 教育背景 / 项目经历 / 校园经历 / 技能证书 / 会做的事；删去 AI 数字人形象，右上角改成真人证件照小图（`.about-head` 两列：文字在左，照片在右）。
3. **作品集页 `index02.html`**：删页首大标题与说明文案，打开即见画廊；画廊 9 张统一尺寸截图弧线自动轮转（每 2s，悬停 / 聚焦不再暂停），计数 `01 / 09`；下半标题「四个作品」，每个作品名后加「原站直达 ↗」外链；明信片保持 桌面 12 栏错落 / ≤1000px 2×2 错落。
4. **`index04.html`**：极简跳转页（`meta refresh` + `location.replace` + 手动链接），不配图、不阐述。
5. **全站 V8 同构响应式**：手机端不再把多列折成单列——导航始终横排、页脚始终三栏、首页 hero 两栏 / 索引三卡、作品集 2×2、案例页两栏 + 五条事实一行 + 三图并排、`c5+c7` / `c4+c8` 保持栏位；只用 `clamp()` 收紧尺寸。
6. **2026-12-21 首页 A 档档案编目层**（用户选择：不要朱红圆章与楷体批注，先走 A 档）：`index.html` + `other/home.css` 加 5 组纯文字 / 细线元素——编目页眉 `ARCHIVE / 001` + `TRACE 2026.12 · 编目 3 卷 · 持续更新`；底行 `4 件作品 · 9 帧截图 · 3 种状态` + `01 / 03`；`§ 01` / `§ 02` 章节编号；状态图注 `S-01~03` + 短虚线；索引卡虚线引点 + `P01` / `P02–06` / `P08`。顺手清理 `.icard__arw` 绝对定位箭头（改为 `.icard__f` 行内）、去掉描述为箭头留的无用右 padding、窄屏档案卡 `dl` 改块级防拆字。零新色、零新字体、零 JS；B 档的朱红圆章 / 楷体批注 / 拆封按钮明确不做。
7. **文案与文档同步**：`index07.html` 内容状态去掉「头像」、`index08.html` 下一步去掉已交付的「贴纸素材」并改「轮播」、（原定制 `404.html` 已按用户要求删除，避免仓库出现非必需文件）；README / BRIEF / PRD / PLAN / DESIGN / SKILLS / AGENT / HANDOFF / info.md 全部按当前站点与「真人头像已补」更新。
8. **2026-12-21 成长页分层重排（已上线）**：仅动 `index08.html` + 新增 `other/growth.css`。页头导语压成两句 + 编目底行；五区块统一 `§ 01–05` 红 mono 编号；四章连续长段落改为四张卡片（编号 / 作品名 / 规格 → 发现短句 → 「如果重做」引文原文）；时间线与事实行加大 padding，工具与规格降为 mono 注脚。核心信息、红只做标记、`c4+c8` 两栏同构、打印提示 / 导航 / 上下页入口均不变。`final-check.js` 五视口 40/40 通过，最长段落 42 字，窄屏卡片正文 ≥12px。README / PRD / DESIGN（新增 〇·F）/ info / HANDOFF 已同步。上线方式 `_draft/deploy-gh-inc.py` 增量重放（仅 7 个变化 blob + 1 个 commit，SHA 与本地一致）；Pages built，线上 8 页 0 失败，成长页 1440 / 390 / 360 专项检查 0 失败（growth.css 生效、4 卡 / 5 个 § 编号 / 4 段引文、最长段落 42 字、两栏同构、零溢出）。

## 三、文件地图

```
assignment5/
├─ index.html          首页（V7 + A 档编目层）：导航 + 编目页眉/底行元信息 + H1「从观察到画面」+ 身份两行 + 档案卡 + 3D 轮播（S-01~03）+ § 章节编号 + 站内索引三卡（引点页码）+ 页脚 + 开场
├─ index01.html        个人介绍（简历式）：右上真人证件照 portrait.webp + 教育 / 项目 / 校园 / 技能 / 会做的事
├─ index02.html        作品集：淡黄纸底 + 素白画廊 9 张统一尺寸截图（2s 弧线轮转）+ 「四个作品」明信片（含原站直达）+ 四枚贴纸
├─ index03.html        红楼梦 · 有声讲解（三张竖屏票根）
├─ index04.html        观察笔记：极简跳转页 → https://wren-106.github.io/blog/
├─ index05.html        使用与满足（宽图 + 拍立得）
├─ index06.html        信息茧房（三张案卷）
├─ index08.html        学习与成长（§ 01–05 分层清单 + 四张短板卡片 / 时间线 / 下一步）
├─ index07.html        联系（三个入口，邮箱待补）
├─ other/base.css      token / 字体栈 / 12 栏 / 字阶 / 导航 / 三栏页脚 / 打印
├─ other/paper.css     纸片 / 胶带 / 贴纸 / 案例版式 / 动效（含 V5 退役样式）
├─ other/main.js       贴纸飘落 / 进场 / 放大 / 年份
├─ other/home.css      仅首页：宋体排版 / 无框 3D 自动轮播 / 站内索引三卡 / 开场 / 降级
├─ other/home.js       仅首页：开场生命周期（每次加载）+ 轮播自动播放与切换
├─ other/works.css     仅作品集页：淡黄 / 素白画廊弧线轮转摆放 / 明信片 12 栏与 2×2 / 贴纸 / 降级
├─ other/works.js      仅作品集页：9 张画廊牌弧线轮转（2s 自动 / 拖拽 / 键盘 / 圆点 / 暂停）
├─ other/growth.css    仅成长页：§ 编号层级 / 四张分层卡片 / 区块留白与窄屏字号下限 / 打印分页
├─ images/works/       9 张作品截图（webp）：01-honglou ×3 / 03-station ×3 / 04-cocoon ×3
├─ images/persona/     portrait.webp（真人证件照）、state-*.webp（首页三状态）、persona-*.webp（V5 遗留未引用）
├─ images/intro/       opening.mp4（561 KB）+ opening-poster.webp
├─ images/stickers/    四枚真实贴纸（透明底，已接入作品集页，≈153 KB）
├─ images/favicon.svg
├─ info.md             简历数据源（基本信息 / 照片映射 / 自述 / 简历小节 / 作品与链接 / 待补）
├─ .nojekyll           GitHub Pages 关闭 Jekyll 处理（空文件）
└─ README / BRIEF / PRD / PLAN / DESIGN / SKILLS / AGENT / HANDOFF（8 份项目文档）
```

## 四、部署与更新

- 线上：<https://wren-106.github.io/assignment5/>；仓库 <https://github.com/wren-106/assignment5>（public，默认分支 `main`）。
- GitHub Pages：`Deploy from a branch` → `main` / `/`；根目录有 `.nojekyll`。
- 站点必须放 `assignment5/` 子路径——作业一占用 `wren-106.github.io` 根目录。
- 本机 `git` 的 https 通道经代理时读响应挂起（HTTP/1.1、schannel、直连都失败，SSH 无密钥），所以上线走了 GitHub REST API 逐对象重放：`_draft/deploy-gh.py`（建仓库 / 补占位提交 / 上传 blob + tree + commit，SHA 与本地逐个一致 / PATCH `refs/heads/main` / `POST /pages` / 轮询构建）；文档更新后重跑同脚本即可同步。网络正常时本地 `git push origin main` 可直接快进。
- 验证脚本：`_draft/final-check.js`（8 页 × 5 视口离线断言）、`_draft/live-check.js`（线上 8 页浏览器检查）。

## 五、已知限制

- 作业二（观察笔记）无截图：站内不放占位——`index04.html` 直接跳转原站，作品集页画廊只有其余三件的 9 张截图；这是有意取舍，不是残缺。
- 首页轮播只有三张状态图（动漫数字人形象），**不是真人照片**；关于页才是真人证件照（`portrait.webp`，右上角小比例）。若要把首页轮播换成真人照需另提供多姿态素材。
- 首页档案编目层只有文字、编号与细线（A 档）：没有印章、没有第二种中文字体、没有拆封交互；参考站 B 档元素按用户决定不做。
- 首页轮播为**无相框 3D 自动轮播**（每 4s 前进）：三张人物始终同时在场（中间 / 两侧），自动切换只是轮换 `is-active / is-left / is-right`；悬停、键盘聚焦、拖拽、离开视口、切后台会停表，「暂停 / 继续」按钮可手动停表；减少动效不自动播。侧边人物用 `filter:saturate(.42)` 降饱和而非半透明；`preserve-3d` 不可加在 perspective 容器上。
- `persona-front.webp` / `persona-full.webp` / `persona-left.webp` 是 V5 遗留备用图，当前无页面引用。
- 改色只动 `other/base.css` 的 `:root`；`paper.css` 内已无硬编码紫色。
- 内页贴纸仍为 CSS 线描占位（全站 5 个、每屏 1 个）；作品集页是四枚真实贴纸。
- 全站无构建、无外部字体、无分析脚本；改样式只动 `other/*.css` 的 token 与对应组件。
- 响应式（V8）为同构多列：窄屏不折叠，只收紧字号与间距；因此 360px 下部分小字为 8.5–11px，属于「保持同一版式」的取舍。

## 六、验收记录（最新：2026-12-20）

| 项 | 结果 |
| --- | --- |
| 页面 | 9 个（index + 01–08） |
| 响应式（`_draft/final-check.js`） | 8 页 × 5 视口（1440×900 / 1024×768 / 768×1024 / 390×844 / 360×800）共 40 组：**40/40 通过**——0 横向溢出、0 控制台错误、0 真实破图；导航始终横排、页脚始终 3 栏同行；首页三索引卡同行 / hero 两栏；关于页照片在右上；作品集 2×2（≥1001 桌面 12 栏错落）；案例页两栏 + 三图并排 + 5 条事实同行；index07/08 的 `c7+c5` / `c4+c8` 两栏 |
| 线上（`_draft/live-check.js`） | 线上 8 页：0 请求失败 / 0 资源 ≥400 / 0 JS 错误 / 0 横向溢出 / 0 破图；html / css / js / webp / mp4 全 200 且 Content-Type 正确；不存在路径 404；无尾斜杠 301 |
| 无 JS | 首页三张状态图无框平铺可点；作品集 9 张画廊牌 + 4 明信片 + 4 贴纸静态可见可点；控件不出现 |
| prefers-reduced-motion | 开场直接跳过、轮播无过渡且不自动播、画廊不自动播、无飘落 |
| 字体 | 全站 `--han` 本地思源宋体栈，9 页抽样首族名 `Source Han Serif SC`，无外部字体请求 |
| 素材体积 | 状态图 322 KB + 视频 561 KB + 海报 16 KB + 贴纸 153 KB + 证件照 3.5 KB；站点（不含 .git）约 2.7 MB |
