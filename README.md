# 周林锋 · 个人作品集（assignment5）

课程「第五次作业」交付站点，也是长期作品集。首屏主张：**我把复杂的事，讲清楚，也讲好看。**
首屏是一位数字人形象站在三张卡片前——个人简介 / 作品集 / 学习与成长，点开卡片像翻一本书。

## 本地打开

不需要任何构建工具：直接双击 `index.html`，或在目录下起一个静态服务：

```bash
python -m http.server 8080
# 打开 http://localhost:8080/
```

## 结构

| 页面 | 内容 |
| --- | --- |
| `index.html` | 首页：数字人 + 三张入口卡 + 书本弹窗 + 书架 |
| `index01.html` | 个人简介：数字人形象、身份卡、自述、时间线、能力 |
| `index02.html` | 作品索引：书架 + 目录 |
| `index03.html` | 红楼梦 · 有声讲解（52″ / 7 镜 / AI 工作流） |
| `index04.html` | 观察笔记（4 栏目 / 10 条 / 零配图） |
| `index05.html` | 使用与满足 · 星际站（6 章 / 5 题 / 15″ 影片） |
| `index06.html` | 信息茧房（10 页案卷 / 6 章 / 3 色） |
| `index08.html` | 学习与成长：四次练习暴露了什么、现在在练、下一步 |
| `index07.html` | 联系：GitHub / 观察笔记 / 邮箱（待补） |
| `404.html` | 定制 404 |

## 技术

手写 HTML / CSS / JS，无框架、无构建、无外部字体、无第三方脚本。
视觉系统见 `DESIGN.md`，待补素材与替换方法见 `HANDOFF.md`。

动效与交互：
- 人物姿态：悬停入口卡时切换数字人姿态并朝该方向微移（桌面 hover 才启用）。
- 书本弹窗：原生 `<dialog>`，单容器 rotateY 翻开；Esc / 点遮罩收拢后关闭，滚动锁与焦点均会还原。
- 作品书签：弹窗内目录行的红色书签跟着当前行移动。
- 书架横滑（原生 scroll-snap + 键盘/拖动增强）、贴纸按落叶轨迹飘落并落定、图片原生 dialog 放大。

## 部署

推送到独立仓库 `assignment5`，GitHub Pages 设为 `main` 根目录 →
`https://wren-106.github.io/assignment5/`（不能放根目录，会覆盖作业一）。

## 文档

`README.md` · `BRIEF.md` · `PRD.md` · `PLAN.md` · `DESIGN.md` · `SKILLS.md` · `AGENT.md` · `HANDOFF.md`
