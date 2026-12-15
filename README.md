# 周林锋 · 个人作品集（assignment5）

课程「第五次作业」交付站点，也是长期作品集。首屏主张：**我把复杂的事，讲清楚，也讲好看。**
首屏是超大宋体标题与档案卡，下面用无相框 3D 自动轮播展示同一个人的三个状态（打招呼 / 思考探索 / 专注创作），配一条进入作品集的票根提示栏。首次访问有一段 5 秒可跳过的开场动效。

## 作业要求对照

| 要求 | 本站对应 |
| --- | --- |
| 内容：个人简历 + 作品集 | `index01.html` 简历 / 关于；`index02.html` 作品集 + `index03–06.html` 四件作品 |
| 工具：model / agent / 其他 | 模型 **DeepSeek-V4.1-Flash**；Agent **WorkBuddy**；实现为手写 HTML / CSS / JS（未用 three.js、React、Vue，无构建工具） |
| 数据：简历信息（info.md + photo） | `info.md`（简历数据源）+ `images/persona/` 人物图；真人头像待补，页面已如实标注 |
| 数据：4 次 assignment 或 4 个代表作（链接） | `info.md` 第五节；站内每个作品入口都带原站外链 |
| 交互 / 动效 | 5 秒开场、3D 自动轮播（悬停 / 按钮暂停，拖拽 / 键盘 / 按钮 / 圆点 / 点侧卡）、画廊 hover、明信片与贴纸浮起、书架横滑、贴纸飘落、图片放大 |
| 内容审核 / 合规 | 不编造头像、邮箱、数据与成果；作品事实取自各自线上页面；AI 参与均标注 |
| 网站结构：index 形式 | `index.html` + `index01–08.html` + `404.html`；`images/`、`other/`；8 份项目文档 + `info.md` |
| 部署 | GitHub Pages（见下方「部署」）；`assignment5/` 子路径 |

## 本地打开

不需要任何构建工具：直接双击 `index.html`，或在目录下起一个静态服务：

```bash
python -m http.server 8080
# 打开 http://localhost:8080/
```

## 结构

| 页面 | 内容 |
| --- | --- |
| `index.html` | 首页：超大宋体标题 + 档案卡 + 三状态 3D 轮播 + 票根提示栏 + 书架（另有一次性开场动效） |
| `index01.html` | 个人简介：数字人形象、身份卡、自述、时间线、能力 |
| `index02.html` | 作品集：淡黄纸底 + 素白画廊（4 张卡）+ 四张明信片目录 + 四枚贴纸 |
| `index03.html` | 红楼梦 · 有声讲解（52″ / 7 镜 / AI 工作流） |
| `index04.html` | 观察笔记（4 栏目 / 10 条 / 零配图） |
| `index05.html` | 使用与满足 · 星际站（6 章 / 5 题 / 15″ 影片） |
| `index06.html` | 信息茧房（10 页案卷 / 6 章 / 3 色） |
| `index08.html` | 学习与成长：四次练习暴露了什么、现在在练、下一步 |
| `index07.html` | 联系：GitHub / 观察笔记 / 邮箱（待补） |
| `404.html` | 定制 404 |
| `info.md` | 简历数据源（姓名、自述、作品链接、照片映射），不参与页面展示 |
| `images/` · `other/` | 图片素材；样式（`base` / `paper` / `home` / `works`）与脚本（`main.js` / `home.js`） |

## 技术

手写 HTML / CSS / JS，无框架、无构建、无外部字体、无第三方脚本。
视觉系统见 `DESIGN.md`，待补素材与替换方法见 `HANDOFF.md`。

动效与交互：
- 一次性开场：5 秒数字人动效，静音自动播、可跳过/开声音、每会话只播一次；减少动效偏好直接跳过。
- 无相框 3D 自动轮播：每 4 秒自动旋转，三张透明人物直接站在纸面上（无边框、无底色），中间最大最清晰、两侧向内侧旋转并降饱和；悬停 / 键盘聚焦 / 拖拽暂停，右下「暂停 / 继续」按钮可手动停表；拖拽 / 方向键 / 按钮 / 圆点 / 点击侧卡都可手动切换，三张卡都是真链接，无 JS 时无框平铺。
- 状态说明随轮播同步（`aria-live`），滚动淡入、hover 反馈。
- 作品集页：画廊卡靠近时抬起摆正放大、明信片 hover 摆正、四枚贴纸微浮起；图钉与胶带交替固定，四张卡都是真链接，无 JS 时全部静态可点。
- 书架横滑（原生 scroll-snap + 键盘/拖动增强）、贴纸按落叶轨迹飘落并落定、图片原生 dialog 放大（均为内页能力）。
- 全站中文优先本地思源宋体字体栈（`base.css :root` 的 `--han`），不加载外部字体。

## 部署

站点必须放在 `assignment5/` 子路径——作业一占用 `wren-106.github.io` 根目录。本地已提交到 `main` 分支并配好 `origin`，剩下三步：

1. 在 GitHub 新建仓库 `assignment5`（不勾选 README，避免首次推送冲突）。
2. 在本目录执行：
   ```bash
   git push -u origin main
   ```
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main` / 目录 `/`（根目录），保存。

约 1–2 分钟后访问 <https://wren-106.github.io/assignment5/>。
验证：首页开场与 3D 轮播 → 作品集页画廊 / 明信片 → 任一作品 → 联系；再打开一个不存在的路径看自定义 404。
仓库根有 `.nojekyll`，GitHub Pages 不启用 Jekyll 处理。

- 备选：Cloudflare Pages 直接连本仓库（构建命令留空、输出目录 `/`），地址为 `*.pages.dev`。

## 文档

`README.md` · `BRIEF.md` · `PRD.md` · `PLAN.md` · `DESIGN.md` · `SKILLS.md` · `AGENT.md` · `HANDOFF.md`，加数据源 `info.md`。
