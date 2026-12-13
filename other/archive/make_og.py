"""生成 OG 分享图（1200×630）与备用 PNG 图标。
版式与站内首页一致：纸白底 + 左侧黑字标题 + 右侧克莱因蓝实色块。
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
PAPER = (250, 250, 248)
INK = (13, 17, 23)
BLUE = (0, 47, 167)
WHITE = (255, 255, 255)
MUTED = (110, 118, 131)

img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)

BOLD = "C:/Windows/Fonts/msyhbd.ttc"
MONO = "C:/Windows/Fonts/consola.ttf"

f_kicker = ImageFont.truetype(MONO, 19)
f_title = ImageFont.truetype(BOLD, 86)
f_title2 = ImageFont.truetype(BOLD, 86)
f_foot = ImageFont.truetype(BOLD, 22)
f_mono_sm = ImageFont.truetype(MONO, 16)
f_ghost = ImageFont.truetype(BOLD, 150)
f_ghost_sm = ImageFont.truetype(MONO, 17)

# 顶部细蓝线
d.rectangle([0, 0, W, 6], fill=BLUE)

# 右侧蓝色块
BLOCK_X = 812
d.rectangle([BLOCK_X, 6, W, H], fill=BLUE)

# 左侧文字
x = 64
d.text((x, 92), "PORTFOLIO 2026 / WREN-106", font=f_kicker, fill=MUTED)
d.text((x, 168), "把复杂的事", font=f_title, fill=INK)
d.text((x, 268), "讲清楚。", font=f_title2, fill=BLUE)

# 一条细线
d.rectangle([x, 430, x + 120, 432], fill=INK)

d.text((x, 466), "周林锋 · 网络与新媒体 · 内容创作者", font=f_foot, fill=INK)
d.text((x, 510), "04 WORKS / VIDEO · TEXT · INTERACTION · ILLUSTRATION",
       font=f_mono_sm, fill=MUTED)

# 蓝块内：106
ghost = "106"
gb = d.textbbox((0, 0), ghost, font=f_ghost)
d.text(((BLOCK_X + W) / 2 - (gb[2] - gb[0]) / 2, 300 - (gb[3] - gb[1]) / 2),
       ghost, font=f_ghost, fill=(255, 255, 255))

d.text((BLOCK_X + 40, 92), "WORK IN", font=f_ghost_sm, fill=(255, 255, 255))
d.text((BLOCK_X + 40, 116), "PROGRESS", font=f_ghost_sm, fill=(255, 255, 255))

d.text((BLOCK_X + 40, H - 72), "FILES 01—04 / EST. 2026",
       font=f_ghost_sm, fill=(210, 220, 250))

out = r"D:/个人网站/assignment5/images/brand/og-cover.jpg"
img.save(out, "JPEG", quality=92, optimize=True, progressive=True)
print("saved", out, img.size)
