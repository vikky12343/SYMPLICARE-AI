"""Normalise the team photos into consistently framed square avatars.

The source shots are wildly inconsistent (seated waist-up, standing half-body,
passport headshot), so object-fit alone cannot make them read as one row. Here we
crop each around its face so every head lands at the same size and height, then
export a square that works in both the circular strip and the About page cards.
"""
from PIL import Image, ImageStat
import os

# Face metrics measured off each source, in original pixels:
# (head top y, chin y, face centre x, vertical nudge)
# The nudge is an optional correction in crop-fraction units, applied after framing:
# positive lifts the face in the finished avatar. Use it to trim a shot that still
# reads low once cropped, without disturbing the measured head size.
FACES = {
    "aman-sharma.jpg":        (40, 248, 400),
    "devraj-bikash-das.jpg":  (62, 292, 298),
    "joe-datt.png":           (28, 300, 235),
    "marriel-johnson.jpg":    (55, 450, 395),
    "sudhanshu-pandey.jpg":   (30, 478, 400),
    "vikky-kumar.jpg":        (24, 107, 168, 0.06),
}

HEAD_FRACTION = 0.50   # head height as a share of the square
HEAD_TOP      = 0.16   # headroom above the hair, so the circular mask never clips it
OUT_SIZE      = 512
SRC_DIR       = "public/images/team"


def edge_colour(im, side):
    """Median colour of one edge, used to extend flat studio backdrops."""
    w, h = im.size
    strip = {
        "top":    (0, 0, w, 2),
        "bottom": (0, h - 2, w, h),
        "left":   (0, 0, 2, h),
        "right":  (w - 2, 0, w, h),
    }[side]
    return tuple(int(v) for v in ImageStat.Stat(im.crop(strip)).median[:3])


def pad(im, left, top, right, bottom):
    """Grow the canvas, filling new area with the colour of the edge it extends."""
    if max(left, top, right, bottom) <= 0:
        return im, 0, 0
    w, h = im.size
    out = Image.new("RGB", (w + left + right, h + top + bottom))
    for side, box in (
        ("top",    (0, 0, out.width, top)),
        ("bottom", (0, out.height - bottom, out.width, out.height)),
        ("left",   (0, 0, left, out.height)),
        ("right",  (out.width - right, 0, out.width, out.height)),
    ):
        if box[3] > box[1] and box[2] > box[0]:
            out.paste(edge_colour(im, side), box)
    out.paste(im, (left, top))
    return out, left, top


for name, metrics in FACES.items():
    head_top, chin, cx = metrics[:3]
    nudge = metrics[3] if len(metrics) > 3 else 0.0
    src = os.path.join(SRC_DIR, name)
    im = Image.open(src).convert("RGB")

    head_h = chin - head_top
    size = round(head_h / HEAD_FRACTION)
    left = round(cx - size / 2)
    top = round(head_top - (HEAD_TOP - nudge) * size)

    im, dx, dy = pad(
        im,
        max(0, -left),
        max(0, -top),
        max(0, left + size - im.width),
        max(0, top + size - im.height),
    )
    left += dx
    top += dy

    im = im.crop((left, top, left + size, top + size)).resize(
        (OUT_SIZE, OUT_SIZE), Image.LANCZOS
    )

    out = os.path.join(SRC_DIR, os.path.splitext(name)[0] + "-avatar.jpg")
    im.save(out, "JPEG", quality=88, optimize=True)
    print(f"{name:26} head {head_h}px -> crop {size}px -> {os.path.basename(out)}")
