# HANDOFF · 运行、修改与部署

给"下一个打开这个项目的人"看——可能是我自己，也可能是接手修改的同学。

---

## 一、本地预览

ES Module 需要 http 协议，**不能直接双击 html 打开**。

```bash
cd assignment5

# 方式一：Python
python -m http.server 8021

# 方式二：Node
npx serve .
```

浏览器访问 `http://127.0.0.1:8021/`。

无依赖、无构建、无 `npm install`。改完 CSS 刷新即可生效。

---

## 二、部署到 GitHub Pages

### 方式 A：独立仓库（推荐）

```bash
cd assignment5
git init
git add .
git commit -m "feat: WREN portfolio (assignment5)"
git branch -M main
git remote add origin https://github.com/wren-106/assignment5.git
git push -u origin main
```

然后在 GitHub 仓库 **Settings → Pages**：

- Source 选 `Deploy from a branch`
- Branch 选 `main`，目录选 `/ (root)`
- 保存，等待 1–2 分钟

线上地址：`https://wren-106.github.io/assignment5/`

### 方式 B：放进主仓库的子目录

如果想让地址保持 `wren-106.github.io/assignment5/` 且只维护一个仓库：

```bash
# 在主仓库 wren-106.github.io 根目录下
cp -r /path/to/assignment5 ./assignment5
git add assignment5
git commit -m "add: assignment5 portfolio"
git push
```

⚠️ **不要**把本站文件放到主仓库根目录——会覆盖作业一（红楼梦）的 `index.html`。

### 部署后必查

1. `https://wren-106.github.io/assignment5/` 首页正常；
2. 八个页面逐个可访问；
3. 图片与 CSS 没有 404（检查路径大小写，GitHub Pages 区分大小写）；
4. 四个作品外链可打开；
5. 手机打开一次，确认导航与图片正常。

---

## 三、修改内容

### 改文字

所有文案都写在对应 HTML 里，直接搜关键词定位：

| 想改什么 | 文件 | 搜索 |
| --- | --- | --- |
| 首页主张 | `index.html` | `把复杂的事` |
| 首页简介 | `index.html` | `我是` |
| 四件作品的一句话介绍 | `index.html` | `work__desc` |
| 自我介绍与时间线 | `index01.html` | `Statement` / `Timeline` |
| 案例正文 | `index03–06.html` | `cblock` |
| 联系方式 | `index07.html` | `contact-rows` |
| 页脚版权 | 所有页面 | `foot__colophon` |

### 改颜色

**最终生效的是 `other/v3.css` 顶部的 `:root`**（它在 `styles.css` 之后加载，会覆盖旧值）。
改主色只需动这一处：

```css
--blue: #1b45e6;   /* 唯一主色：结构色 */
--blue-deep: #0b2b9e;
--blue-grid: rgba(27,69,230,.055);  /* 网格纸竖栏线，随主色同步 */
--paper: #f1f0e9;
--ink: #14161c;
```

⚠️ 蓝色在 README / DESIGN / 页面 Colophon 里也有文字描述，记得同步。
`other/styles.css` 里的旧 `:root` 请勿改动——它是 V1 骨架的遗留值，改了也不会生效。

### 改页面顺序

案例页的"下一件"链接写在 `case-next` 区块里，改 `href` 即可。

---

## 四、替换素材

### 1. 头像（最重要）

准备一张 **4:5 竖版**照片（建议 1200×1500px，JPG/WebP），存为：

```text
images/profile/portrait.jpg
```

打开 `index01.html`，搜索 `头像位`，把这段：

```html
<div class="portrait">
  <!-- 头像位：待用户交付「大头特效」照片后，替换为 ... -->
  <div class="portrait__ph">
    <b>106</b>
    <span>Portrait in progress<br>大头特效制作中</span>
  </div>
</div>
```

替换为：

```html
<div class="portrait">
  <img src="images/profile/portrait.jpg" alt="周林锋的头像" width="1200" height="1500">
</div>
```

同时把下方的 `FIG. 00 · PORTRAIT / 2000×2500 · 4:5` 改成实际尺寸。

### 2. 邮箱

当前联系页邮箱一栏是"待装订 · Pending"，没有使用虚构地址。拿到邮箱后：

打开 `index07.html`，搜索 `待装订`，把这一整块：

```html
<div class="crow">
  <span class="crow__k"><b>电子邮件</b><span>Email</span></span>
  <span class="crow__v pending">待装订 · Pending</span>
</div>
```

改为：

```html
<a class="crow" href="mailto:你的邮箱@example.com">
  <span class="crow__k"><b>电子邮件</b><span>Email</span></span>
  <span class="crow__v">你的邮箱@example.com <span class="arw" aria-hidden="true">↗</span></span>
</a>
```

同时删掉底部 `contact-note` 里"Email 一栏会在下次更新补上"那句。

另外建议把导航右上角的"写信给我"按钮改为 `mailto:` 链接（三个页面：`index.html`、`index01–07` 的 `.nav__cta`）。

### 3. 作品链接

在 `index03–06.html` 的 `<dl class="facts">` 里，找到 `Live` 与 `Repo` 两行，替换 `href`。

同时页脚三处 `Elsewhere` 也要同步（所有页面）。

### 4. 分享图

替换 `images/brand/og-cover.jpg`（1200×630），或重新生成：

```bash
python other/archive/make_og.py
```

脚本会按 V3「靛蓝制图室」首页同一套版式重画：暖纸底 + 淡蓝制图网格 + 宋体大字 + 轮廓编号 106 + 底部蓝色数据带。

### 5. 作品图片

放入 `images/works/01-honglou/`、`03-station/`、`04-cocoon/`，
建议先压到长边 ≤1400px、单张 ≤300KB 的 WebP。
采集脚本参考 `other/archive/fetch_assets.py`。

替换后记得同步 HTML 里的 `alt` 与 `width`/`height`。

---

## 五、常见问题

**Q：打开是白屏 / 样式全无？**
A：八成是直接双击了 html。用本地服务器访问。

**Q：图片显示不出来，线上 404？**
A：GitHub Pages 区分大小写。检查文件名是否与 HTML 里完全一致（例如 `cover.webp` 不能写成 `Cover.webp`）。

**Q：动画没生效？**
A：系统开了"减弱动态效果"时，全站动画会关闭（这是有意的）。关掉系统设置再看。

**Q：首屏文字一开始看不见？**
A：标题有入场动画。若动画异常，2.6 秒后脚本会强制显示所有内容作为兜底。

**Q：改了 CSS 不生效？**
A：浏览器缓存。强制刷新（Ctrl/⌘ + Shift + R）。

**Q：手机上哪都点不动？**
A：检查是否误删了 `other/main.js`；但即使 JS 失效，导航链接也应可见可用。

---

## 六、课堂演示（3–5 分钟）

按这条路径讲，每站一句话，不念稿：

| 时长 | 页面 | 讲什么 |
| --- | --- | --- |
| 0:00–0:40 | 首页 | "四件作品，四种语法。我没有把它们做成一套模板，因为它们的题材本来就不一样。" |
| 0:40–1:10 | 首页作品区 | 指着四种画框："拱形是园林，排版样本是因为这件作品没有图，舷窗是因为它是界面，切角是因为它是案卷。" |
| 1:10–1:40 | 作品 01 | "AI 能对齐时间戳，对齐不了情绪——这是我这次最大的收获。" |
| 1:40–2:10 | 作品 02 | "去掉图片后，只剩写什么、怎么排、凭什么信你。" |
| 2:10–2:40 | 作品 03 | "我没有解释理论，我让读者答五道题，站才活。" |
| 2:40–3:10 | 作品 04 | "概念被讲烂了，所以要换文体：不做科普，做案卷。" |
| 3:10–3:40 | 关于 / 联系 | "四件作品都没到成熟的程度，但方向是一致的。" |

**演示前检查**：
- [ ] 本地服务器已启动（`python -m http.server 8021`）
- [ ] 四个外链可以打开（或准备好本地截图备用）
- [ ] 手机端也打开一次，证明响应式
- [ ] 浏览器缩放 100%，窗口不要太窄

**现场断网预案**：四个案例页都有本地截图，直接讲截图即可，外链留作补充。

---

## 七、交接清单

- [ ] 站点在 `assignment5/` 根目录，`index.html` 可直接访问
- [ ] 八个页面 + 404 均正常
- [ ] `images/`、`other/` 目录存在
- [ ] 八份文档齐备
- [ ] 头像已替换（或明确保留占位）
- [ ] 邮箱已替换（或明确保留 Pending）
- [ ] 四个作品外链核对无误
- [ ] 已推送 GitHub 并开启 Pages
- [ ] 手机端验证通过
- [ ] 课堂演示路径演练一次
