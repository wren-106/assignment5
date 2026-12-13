"""下载并压缩四个作业的展示素材为 WebP。
用法: python fetch_assets.py
仅用于素材采集阶段，不进最终站点引用路径。
"""
import io
import os
import ssl
import urllib.request

from PIL import Image

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

ROOT = r"D:/个人网站/assignment5/images/works"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

JOBS = [
    # (输出路径, 源地址, 目标宽度, 质量)
    ("01-honglou/cover.webp", "https://wren-106.github.io/assets/images/poster.jpg", 900, 84),
    ("01-honglou/shot-03.webp", "https://wren-106.github.io/assets/images/shot3.jpg", 900, 82),
    ("01-honglou/shot-05.webp", "https://wren-106.github.io/assets/images/shot5.jpg", 900, 82),
    ("01-honglou/shot-07.webp", "https://wren-106.github.io/assets/images/shot7.jpg", 900, 82),
    ("01-honglou/shot-02.webp", "https://wren-106.github.io/assets/images/shot2.jpg", 900, 82),
    ("03-station/cover.webp", "https://wren-106.github.io/Assignment3/assets/video/ug-15s-poster.webp", 1100, 82),
    ("03-station/s1-cockpit.webp", "https://wren-106.github.io/Assignment3/assets/img/s1-cockpit.webp", 1400, 82),
    ("03-station/s5-bedside.webp", "https://wren-106.github.io/Assignment3/assets/img/s5-bedside.webp", 1100, 82),
    ("04-cocoon/cover.webp", "https://wren-106.github.io/Assesgment4/art/04-cocoon.jpg", 1200, 84),
    ("04-cocoon/arena.webp", "https://wren-106.github.io/Assesgment4/art/03-arena.jpg", 1200, 82),
    ("04-cocoon/breach.webp", "https://wren-106.github.io/Assesgment4/art/07-breach.jpg", 1100, 82),
    ("04-cocoon/ev01.webp", "https://wren-106.github.io/Assesgment4/art/ev01.jpg", 1000, 82),
    ("04-cocoon/ev03.webp", "https://wren-106.github.io/Assesgment4/art/ev03.jpg", 1000, 82),
]

for rel, url, width, quality in JOBS:
    out = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    req = urllib.request.Request(url, headers=UA)
    raw = urllib.request.urlopen(req, timeout=60, context=ctx).read()
    im = Image.open(io.BytesIO(raw))
    ow, oh = im.size
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGB")
    if im.width > width:
        im = im.resize((width, round(oh * width / ow)), Image.LANCZOS)
    if im.mode == "RGBA":
        im.save(out, "WEBP", quality=quality, method=6)
    else:
        im.save(out, "WEBP", quality=quality, method=6)
    print(f"{rel:34s} {ow}x{oh} -> {im.size[0]}x{im.size[1]}  {os.path.getsize(out)//1024}KB")

# 星云 SVG 直接复制（矢量，不压缩）
svg_url = "https://wren-106.github.io/Assignment3/assets/img/nebula-1.svg"
svg_out = os.path.join(ROOT, "03-station/nebula.svg")
raw = urllib.request.urlopen(
    urllib.request.Request(svg_url, headers=UA), timeout=60, context=ctx
).read()
with open(svg_out, "wb") as f:
    f.write(raw)
print("nebula.svg", len(raw), "bytes")
