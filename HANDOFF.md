# HANDOFF · 交接与待补清单

> 状态：2026-12-14，V5「数字人书桌」已完成并可本地直接打开（全站米白 + 红黑）。以下缺的是**素材**，不是代码。

## 一、待补四项

| # | 缺什么 | 现在页面上怎么显示 | 补上后改哪里 |
| --- | --- | --- | --- |
| 1 | 真人头像（4:5，大头特效版） | 已改用**数字人形象**顶上：首页首屏三姿态 + 关于页 4:5 卡位 | 若换真人照：把 `images/persona/persona-front.webp` 换掉即可，首页与关于页会同时生效；也可只改 `index01.html` 里 `.portrait img` 的 `src` |
| 2 | 作业二（观察笔记）截图 | 首页与索引页书架上是米色「观察笔记 / 待换截图」样本册 | 存为 `images/works/02-notes/cover.webp`，把两处 `.book--note` 整块换成 `<a class="book" href="index04.html" style="--bh:300px;--lift:-8px"><img src="images/works/02-notes/cover.webp" alt="观察笔记首页截图" width="1200" height="750"><span class="book__no">02</span></a>`；同时删掉 `index04.html` 里标注「截图待补」的虚线卡 |
| 3 | 邮箱 | 联系页写「Pending · 待装订」，**没有** mailto | 在 `index07.html` 找到 `Pending`，换成 `<a class="link" href="mailto:你的邮箱">你的邮箱</a>`；导航与页脚的「写信给我」同步 |
| 4 | 5 张贴纸 PNG | 现为 CSS 线描图标占位 | 存到 `images/stickers/`：`book.png`、`pinwheel.png`、`booth.png`、`board.png`、`camera.png`；把对应 `<svg class="sticker__ico">…</svg>` 换成 `<img class="sticker__ico" src="images/stickers/book.png" alt="">` |

贴纸出现在：首页（book）、关于（booth）、index03（camera）、index05（pinwheel）、index06（board）。
**配额别破**：全站 5 个、每屏 1 个、一种只用一次。

## 二、文件地图

```
assignment5/
├─ index.html          首页：数字人 + 三卡 + 书本弹窗 + 书架
├─ index01.html        个人简介：数字人形象、身份卡、自述、时间线、能力
├─ index02.html        作品索引：书架 + 目录列表
├─ index03.html        红楼梦 · 有声讲解（三张竖屏票根）
├─ index04.html        观察笔记（文字样本 + 截图待补）
├─ index05.html        使用与满足（宽图 + 拍立得）
├─ index06.html        信息茧房（三张案卷）
├─ index08.html        学习与成长（短板对照 / 现在在练 / 下一步）
├─ index07.html        联系（三个入口，邮箱待补）
├─ 404.html            斜放纸条
├─ other/base.css      token / 12 栏 / 字阶 / 导航 / 页脚 / 打印
├─ other/paper.css     纸片 / 胶带 / 贴纸 / 书架 / 舞台 / 书本弹窗 / 案例版式 / 动效
├─ other/main.js       人物姿态 / 书本弹窗 / 书架 / 贴纸飘落 / 进场 / 放大 / 年份
├─ images/works/       11 张作品截图（webp，≈965 KB）
├─ images/persona/     3 张抠好的数字人（front / left / full，webp，≈344 KB）
└─ images/favicon.svg
```

## 三、部署

站点必须放在 `assignment5/` 子路径——作业一占用 `wren-106.github.io` 根目录。

1. 新建仓库 `assignment5`，把本目录内容推到 `main`。
2. Settings → Pages → Source: `Deploy from a branch`，分支 `main` / 根目录。
3. 访问 `https://wren-106.github.io/assignment5/`。
4. 验证：首页 → 书架 → 任一案例 → 下一件 → 联系；再刷新一次 404 路径确认自定义 404 生效。

## 四、已知限制

- 02 截图缺失时，书架上是一处明显的占位，属于**有意标注**，不是残缺。
- 人物只有三张姿态图，"看向右侧"是用 `persona-left` 水平镜像得到的，会翻转皮衣拉链与肩包方向；单帧呈现时不可辨。
- 改色只动 `other/base.css` 的 `:root`；`paper.css` 内已无硬编码紫色。
- 贴纸占位是线描图标，视觉强度低于正式贴纸，补图后需再看一眼间距。
- 全站无构建、无外部字体、无分析脚本；改样式只动 `other/*.css` 的 token 与对应组件。
- 移动端 ≤900px 纸片旋转归零（防溢出），因此手机上更"平"，属于设计取舍。

## 五、验收记录（2026-12-14）

| 项 | 结果 |
| --- | --- |
| 页面 | 10 个（index + 01–08 + 404） |
| 1440 / 1024 / 820 / 390 横向溢出 | 0（10 页 × 4 视口 = 40 组） |
| 站内链接与图片引用 | 0 缺失 |
| 无 JS | 正文完整，三卡分别跳 index01 / 02 / 08，人物图正常加载 |
| prefers-reduced-motion | 无飘落、无姿态切换、无翻页动画 |
| 控制台错误 | 0 |
| 图片体积 | 作品 ≈965 KB + 人物 ≈344 KB，站点总计约 1.5 MB |
