# 周林锋 · 个人作品集（assignment5）

课程「第五次作业」交付站点，也是长期作品集。首屏主张：**我把复杂的事，讲清楚，也讲好看。**

## 本地打开

不需要任何构建工具：直接双击 `index.html`，或在目录下起一个静态服务：

```bash
python -m http.server 8080
# 打开 http://localhost:8080/
```

## 结构

| 页面 | 内容 |
| --- | --- |
| `index.html` | 首页：主张、纸片叠压、书架预览、关于摘要 |
| `index01.html` | 关于：头像位、身份卡、自述、时间线、能力 |
| `index02.html` | 作品索引：书架 + 目录 |
| `index03.html` | 红楼梦 · 有声讲解（52″ / 7 镜 / AI 工作流） |
| `index04.html` | 观察笔记（4 栏目 / 10 条 / 零配图） |
| `index05.html` | 使用与满足 · 星际站（6 章 / 5 题 / 15″ 影片） |
| `index06.html` | 信息茧房（10 页案卷 / 6 章 / 3 色） |
| `index07.html` | 联系：GitHub / 观察笔记 / 邮箱（待补） |
| `404.html` | 定制 404 |

## 技术

手写 HTML / CSS / JS，无框架、无构建、无外部字体、无第三方脚本。
视觉系统见 `DESIGN.md`，待补素材与替换方法见 `HANDOFF.md`。

动效三件：书架横滑（原生 scroll-snap + 键盘/拖动增强）、贴纸按落叶轨迹飘落并落定、图片原生 dialog 放大。

## 部署

推送到独立仓库 `assignment5`，GitHub Pages 设为 `main` 根目录 →
`https://wren-106.github.io/assignment5/`（不能放根目录，会覆盖作业一）。

## 文档

`README.md` · `BRIEF.md` · `PRD.md` · `PLAN.md` · `DESIGN.md` · `SKILLS.md` · `AGENT.md` · `HANDOFF.md`
