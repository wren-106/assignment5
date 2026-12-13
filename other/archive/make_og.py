"""生成 OG 分享图（1200×630）。
版式与站内 V3「靛蓝制图室 / Blueprint Atelier」首页一致：
暖纸底 + 淡蓝制图网格 + 宋体大字 + 轮廓编号水印 + 蓝色实色数据带 + mono 标注。
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
PAPER = (241, 240, 233)
INK = (20, 22, 28)
INK2 = (72, 74, 83)
BLUE = (27, 69, 230)
BLUE_DEEP = (11, 43, 158)
WHITE = (255, 255, 255)
MUTED = (131, 132, 124)
LINE = (211, 209, 196)
GRID = (233, 235, 244)   # 极淡蓝网格线

img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)

MONO = "C:/Windows/Fonts/consola.ttf"
MONOB = "C:/Windows/Fonts/consolab.ttf"
SERIF = "C:/Windows/Fonts/STZHONGS.TTF"   # 华文中宋
GHOST = "C:/Windows/Fonts/consolab.ttf"

f_kicker = ImageFont.truetype(MONOB, 18)
f_title = ImageFont.truetype(SERIF, 92)
f_mono_sm = ImageFont.truetype(MONO, 16)
f_mono_xs = ImageFont.truetype(MONO, 14)
f_ghost = ImageFont.truetype(GHOST, 300)
f_band_n = ImageFont.truetype(MONOB, 62)
f_band_l = ImageFont.truetype(MONO, 14)
f_foot = ImageFont.truetype(MONOB, 20)

# --- 1. 淡蓝制图网格：16 等分竖线 + 96px 基线 ---
for i in range(1, 16):
    x = round(W * i / 16)
    d.line([(x, 0), (x, H)], fill=GRID, width=1)
for y in range(96, H, 96):
    d.line([(0, y), (W, y)], fill=GRID, width=1)

# --- 2. 顶部蓝线 + 底部发丝线 ---
d.rectangle([0, 0, W, 6], fill=BLUE)

# --- 3. 轮廓编号水印 106（空心描边） ---
ghost = "106"
gb = d.textbbox((0, 0), ghost, font=f_ghost)
gw, gh = gb[2] - gb[0], gb[3] - gb[1]
d.text((W - 60 - gw, 40 - gb[1]), ghost, font=f_ghost,
       fill=PAPER, stroke_width=2, stroke_fill=(214, 220, 245))

# --- 4. 左侧主文案 ---
x = 64
# kicker 蓝方块
d.rectangle([x, 78, x + 9, 87], fill=BLUE)
d.text((x + 20, 74), "PORTFOLIO 2026  /  WREN-106", font=f_kicker, fill=BLUE)

d.text((x, 148), "你好，我是周林锋。", font=f_title, fill=INK)
d.text((x, 258), "把复杂的事，", font=f_title, fill=INK)
# 蓝色关键词 + 手绘感下划线
kw = "讲清楚"
d.text((x, 368), kw, font=f_title, fill=BLUE)
kb = d.textbbox((0, 0), kw, font=f_title)
d.line([(x + 4, 368 + 96), (x + (kb[2] - kb[0]) - 2, 368 + 92)], fill=BLUE, width=4)
d.text((x + (kb[2] - kb[0]) + 6, 368), "，也讲好看。", font=f_title, fill=INK)

# --- 5. 蓝色实色数据带 ---
BAND_Y = 500
d.rectangle([0, BAND_Y, W, H], fill=BLUE)
d.rectangle([0, BAND_Y, W, BAND_Y + 2], fill=BLUE_DEEP)
cells = [("04", "SELECTED WORKS"), ("04", "MEDIA / 4 FORMS"),
         ("10", "NOTES / OBSERVATIONS"), ("'26", "PORTFOLIO EDITION")]
cw = W / 4
for i, (n, lab) in enumerate(cells):
    cx = i * cw
    if i:
        d.line([(cx, BAND_Y + 12), (cx, H - 12)], fill=(255, 255, 255), width=1)
    d.text((cx + (32 if i else 64), BAND_Y + 18), n, font=f_band_n, fill=WHITE)
    d.text((cx + (32 if i else 64), BAND_Y + 92), lab, font=f_band_l, fill=(220, 228, 255))

# --- 6. 带上方的坐标标注 ---
d.text((x, BAND_Y - 26), "§ 00  /  INDEX     ·     SELECTED WORKS 01—04",
       font=f_mono_xs, fill=MUTED)
d.text((W - 300, BAND_Y - 26), "BLUEPRINT ATELIER", font=f_mono_xs, fill=BLUE)

# --- 7. 右上竖排边注（横排模拟，保持可读） ---
d.text((W - 60, 20), "+", font=f_foot, fill=BLUE)

out = r"D:/个人网站/assignment5/images/brand/og-cover.jpg"
img.save(out, "JPEG", quality=92, optimize=True, progressive=True)
print("saved", out, img.size)
