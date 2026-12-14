# SKILLS · 这个项目用到的技能与知识

## 一、前端

| 技能 | 用在哪 |
| --- | --- |
| 语义化 HTML + 无构建多页结构 | 9 个页面的共同骨架，导航与页脚手写复用 |
| CSS 自定义属性（token） | 配色、字阶、间距全部走 `:root`，改一处全站生效 |
| CSS Grid 12 栏 + `minmax(0,1fr)` | 所有版式；`minmax(0,..)` 是防溢出的关键 |
| `aspect-ratio` + `object-fit/position` | 五种纸片按原生比例出图，`object-position` 保住书名 |
| `scroll-snap` | 书架横滑，无 JS 也能用 |
| `clamp()` 流式排版 | 字号与间距在 390→1440 之间连续变化 |
| `IntersectionObserver` | 进场与贴纸触发 |
| `sessionStorage` | 贴纸只播一次，翻页返回不重播 |
| `@keyframes` + `cubic-bezier` | 落叶轨迹与落定回弹 |
| `prefers-reduced-motion` | 减少动效时全部静态 |
| 原生 `<dialog>` | 图片放大，无第三方库 |
| `<details>` | 移动端菜单，无 JS 可用 |
| 打印样式 `@media print` | 关于页输出纯文本简历 |

## 二、设计与排版

- 用**素材原生比例**决定纸片形态（票根 / 明信片 / 拍立得 / 样本册 / 案卷），而不是先定框再裁图。
- 用**配额**控制手作浓度：胶带 ≤1/页、贴纸 ≤5、旋转三档、正文零旋转。
- 用**尺度反差**代替装饰：窄栏正文 + 宽图、超大标题 + 10px mono 标签。
- 参考来源：One Page Love（窄栏排版）、featurd.me 的 Paper Cut / Folio、skillry 的剪贴簿与拼贴配方（只取规则，不搬视觉资产）。

## 三、验证手段

| 手段 | 用途 |
| --- | --- |
| Playwright（本机 Edge channel） | 真实视口截图 + 批量溢出检测，390 用真实视口而非窗口尺寸 |
| 逐元素 `getBoundingClientRect` | 找出超出视口宽度的元素，排除书架内部滚动 |
| `javaScriptEnabled:false` 上下文 | 验证无 JS 时正文完整 |
| `reducedMotion:'reduce'` 上下文 | 验证动效降级 |
| Python + Pillow | 统计图片比例、色调、明暗，作为风格判定依据 |
| 链接与资源存在性扫描 | 保证 0 死链 |

## 四、协作与工程

- Git 分阶段提交（设计稿 / 结构 / 视觉系统 / 修溢出）。
- 单一职责文件：`base.css`（版式）、`paper.css`（视觉与动效）、`main.js`（行为）。
- 待补项集中记录在 `HANDOFF.md`，页面上同步标注，不靠口头约定。
