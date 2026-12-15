# HANDOFF · 交接与待补清单

> 状态：2026-12-15，V6 两阶段均已落地——首页（杂志宋体 + 3D 轮播 + 开场动效）与作品集页（淡黄素白画廊 + 四张明信片目录 + 四枚贴纸），其余 8 页仍是 V5 版式但已统一宋体字体栈。作业格式已对齐（`info.md`、`.nojekyll`、文档），本地已提交到 `main` 并配好 `origin`，**尚未推送**。以下缺的只是**素材**与最后三步推送，不是 bug。

## 一、待补三项

| # | 缺什么 | 现在页面上怎么显示 | 补上后改哪里 |
| --- | --- | --- | --- |
| 1 | 真人头像（4:5，大头特效版） | 首页用三张**动漫状态图** `images/persona/state-*.webp`；关于页 4:5 卡位是 `persona-front.webp`（数字人形象，AI 替身） | 若换真人照：改 `index01.html` 里 `.portrait img` 的 `src`；首页轮播是动漫形象，是否一并换需先确认 |
| 2 | 作业二（观察笔记）截图 | 首页书架上是米色「观察笔记 / 待换截图」样本册；作品集页画廊用原站宋体文字样本（标注「文字样本 · 非截图」） | 存为 `images/works/02-notes/cover.webp`，把 `index.html` 里 `.book--note` 整块换成 `<a class="book" href="index04.html" style="--bh:270px;--lift:0px"><img src="images/works/02-notes/cover.webp" alt="观察笔记首页截图" width="1200" height="750"><span class="book__no">02</span></a>`；同时删掉 `index04.html` 里标注「截图待补」的虚线卡。作品集页画廊的 `.gcard--2` 是否换成截图由你决定，文字样本本身是有意保留的诚实做法 |
| 3 | 邮箱 | 联系页写「Pending · 待装订」，**没有** mailto | 在 `index07.html` 找到 `Pending`，换成 `<a class="link" href="mailto:你的邮箱">你的邮箱</a>`；导航与页脚的「写信给我」同步 |

**已交付并接入（2026-12-15）**：四枚真实贴纸 `images/stickers/{camera,notebook,mouse,palette}.webp`（透明底、高 420，共 ≈153KB）
已在作品集页四张明信片的四角（01 右上、02 左上、03 左下、04 右上），各配一种媒介；内页原有的 5 枚 CSS 线描占位仍按 V5 配额保留（全站 5 个、每屏 1 个、一种只用一次）。
若要把线描占位换成真实图，改 `paper.css` 里 `.sticker--img img` 尺寸（现 78px）后逐页替换。

## 一·B、V6 第二阶段（已完成）

1. `index02.html` 作品集页按 `网站设计md` 重做：**柔和淡黄**纸张底、上半「素白画廊」四张卡沿弧线/斜向阶梯陈列（hover 抬起摆正放大）、下半四张微倾明信片目录，用图钉与胶带交替固定并搭配四枚贴纸。
2. `--han` 本地字体栈从 `home.css` 提升到 `base.css :root`，`body` 与 `h1–h4` 全站生效。
3. 约束优先级：**以新文档为准**，淡黄与 4 枚贴纸只用于作品集页，红色仍只做标记，其余页面维持米白红黑。
4. 第四类媒介在新文档中写作「PPT」，但作业四实为 10 页翻页式案卷叙事、并非 PPTX 文件，页面按「演示叙事 / SLIDES」如实标注，说明文字里也写清了。

## 二、文件地图

```
assignment5/
├─ index.html          首页：宋体标题 + 档案卡 + 3D 轮播 + 票根提示栏 + 书架 + 开场
├─ index01.html        个人简介：数字人形象、身份卡、自述、时间线、能力
├─ index02.html        作品集：淡黄纸底 + 素白画廊 + 四张明信片目录 + 四枚贴纸
├─ index03.html        红楼梦 · 有声讲解（三张竖屏票根）
├─ index04.html        观察笔记（文字样本 + 截图待补）
├─ index05.html        使用与满足（宽图 + 拍立得）
├─ index06.html        信息茧房（三张案卷）
├─ index08.html        学习与成长（短板对照 / 现在在练 / 下一步）
├─ index07.html        联系（三个入口，邮箱待补）
├─ 404.html            斜放纸条
├─ other/base.css      token / 字体栈 / 12 栏 / 字阶 / 导航 / 页脚 / 打印
├─ other/paper.css     纸片 / 胶带 / 贴纸 / 书架 / 案例版式 / 动效（含 V5 退役样式）
├─ other/main.js       书架 / 贴纸飘落 / 进场 / 放大 / 年份（V5 舞台与弹窗脚本已移除）
├─ other/home.css      仅首页：宋体排版 / 无框 3D 自动轮播 / 票根提示栏 / 开场 / 降级
├─ other/home.js       仅首页：开场生命周期 + 轮播自动播放与切换
├─ other/works.css     仅作品集页：淡黄 / 素白画廊 / 明信片 / 贴纸 / 降级
├─ images/works/       9 张作品截图（webp，≈965 KB）
├─ images/persona/     V5 三姿态 + V6 三张状态图（抠白底、高 1200）
├─ images/intro/       opening.mp4（561 KB）+ opening-poster.webp
├─ images/stickers/    四枚真实贴纸（透明底，已接入作品集页，≈153 KB）
├─ images/favicon.svg
├─ info.md             简历数据源（基本信息 / 自述 / 照片映射 / 四件作品与链接 / 待补）
├─ .nojekyll           GitHub Pages 关闭 Jekyll 处理（空文件）
└─ README / BRIEF / PRD / PLAN / DESIGN / SKILLS / AGENT / HANDOFF（8 份项目文档）
```

## 三、部署（GitHub Pages）

站点必须放在 `assignment5/` 子路径——作业一占用 `wren-106.github.io` 根目录。
本地已完成：分支改名为 `main`、全部改动提交、`origin` 指向 `https://github.com/wren-106/assignment5.git`。**未推送**；GitHub 上目前还没有 `assignment5` 仓库，`https://wren-106.github.io/assignment5/` 为 404。

1. 在 GitHub 新建仓库 `assignment5`（不勾选 README / .gitignore，避免首次推送冲突）。
2. 在本目录执行 `git push -u origin main`。
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main` / 目录 `/`（根目录），保存。
4. 约 1–2 分钟后访问 `https://wren-106.github.io/assignment5/`。
5. 验证：首页开场与轮播 → 作品集页画廊 / 明信片 → 任一作品 → 联系；再打开一个不存在的路径确认自定义 404。

仓库根有 `.nojekyll`，GitHub Pages 不启用 Jekyll。备选：Cloudflare Pages 连本仓库（构建命令留空、输出目录 `/`）。

## 四、已知限制

- 02 截图缺失时，首页书架上是一处明显的占位，作品集页画廊则是宋体文字样本并标注「非截图」，均属**有意标注**，不是残缺。
- V6 首页轮播只有三张状态图，**无相框 3D 自动轮播**（每 4s 前进）：三张人物始终同时在场（中间 / 两侧），自动切换只是轮换 `is-active / is-left / is-right`；悬停、键盘聚焦、拖拽、离开视口、切后台会停表，「暂停 / 继续」按钮可手动停表；减少动效不自动播。侧边人物用 `filter:saturate(.42)` 降饱和而非半透明，避免透出背景；`preserve-3d` 仍不可加。
- 关于页用的是 `images/persona/persona-front.webp`；`persona-full.webp` 与 `persona-left.webp` 是 V5 遗留的备用图（当前未被任何页面引用）。V5 水平镜像「看向右侧」的姿态切换已随舞台退役。
- 改色只动 `other/base.css` 的 `:root`；`paper.css` 内已无硬编码紫色。
- 贴纸占位是线描图标，视觉强度低于正式贴纸，补图后需再看一眼间距。
- 全站无构建、无外部字体、无分析脚本；改样式只动 `other/*.css` 的 token 与对应组件。
- 移动端 ≤900px 纸片旋转归零（防溢出），因此手机上更"平"，属于设计取舍。

## 五、验收记录（2026-12-15 复跑）

| 项 | 结果 |
| --- | --- |
| 页面 | 10 个（index + 01–08 + 404） |
| 子路径模拟（`/assignment5/`，2026-12-15 追加） | 从父目录起 `http.server`：10 页 + 目录地址均 200；36 个页面资源 0 非 200、0 请求失败、0 控制台 / 页面错误；1440 与 390 溢出 0；无 JS 下首页 3 张状态卡与 3 个链接、作品集页 4 画廊卡 + 4 明信片 + 4 贴纸均在 |
| 格式对齐（2026-12-15 追加） | 新增 `info.md`、`.nojekyll`；README 增作业要求对照表与部署步骤；218 处站内引用精确大小写 0 缺失（含 `info.md` 记录） |
| 1440 / 1024 / 820 / 390 横向溢出 | 0（10 页 × 4 视口 = 40 组） |
| 站内链接与图片引用 | 首页 22 处 + 作品集页 21 处引用 0 缺失 |
| 无 JS | 首页三张档案卡平铺；作品集页 4 张画廊卡 + 4 张明信片 + 4 枚贴纸全部静态可见可点；开场与控件不出现 |
| prefers-reduced-motion | 开场直接跳过、轮播无过渡且不自动播（暂停按钮隐藏、呼吸浮动关闭）、作品集页无 hover 过渡、无飘落 |
| 轮播 | 自动轮播 4.4s / 8.5s 依次前进、悬停暂停、移开续播、按钮暂停与继续、键盘聚焦暂停、失焦续播、手动切换重新计时、点击侧卡不跳转、拖拽 / 方向键 / 左右按钮 / 圆点全部通过 |
| 开场 | 首次显示、跳过、刷新不再播、自然播完退场、声音开关、焦点回标题全部通过 |
| 作品集页 | 4 视口 0 溢出；画廊卡 hover 抬起摆正放大、贴纸浮起；明信片改为不规则错落（5/4/5/4 列、±3.4° 内倾角、上下错位轻微叠压）+ 图钉 2 枚（01、03 顶边）/ 胶带 2 条（02 右上、04 左上）+ 四枚贴纸分贴四角，hover 摆正抬起且贴纸微浮起；≤1000 两列不叠压、≤720 单列；10 页抽样字体首族名均为 `Source Han Serif SC` |
| 控制台错误 | 0 |
| 素材体积 | 状态图 322 KB + 视频 561 KB + 海报 16 KB + 贴纸 153 KB；站点（不含 .git）约 2.7 MB |
