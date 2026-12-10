"""Sponsor videos (Rachid, Aylan): manager's branding over the finished edit.
 - TOP: the manager's logos, animated, alternating all video long (2977 logo -> tour dates -> 2977 -> cities)
 - BOTTOM: large Philadelphia date / time / venue banner in the manager's style (navy + red, condensed)
Picture composited with ffmpeg (audio copied). The edit itself is untouched.
Usage: python3 sponsor_branding.py in.mp4 out.mp4 [--hide-from SECONDS]   (hide over a final end card)"""
import os, sys, subprocess, argparse, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(ROOT, "media", "branding")
NAVY = (29, 43, 107); RED = (186, 40, 46); WHITE = (255, 255, 255)
SAIRA = os.path.join(B, "SairaCondensed-Bold.woff"); MONT = os.path.join(B, "Montserrat-Medium.woff"); MONTB = os.path.join(B, "Montserrat-Bold.woff")
W, H, FPS = 1080, 1920, 30
TOP_H = 210                              # top band height for the logo animation

def text(t, path, size, color, tracking=0):
    f = ImageFont.truetype(path, size); ws = [f.getlength(c) for c in t]
    w = int(sum(ws) + tracking * (len(t) - 1)) + 4; a, d = f.getmetrics()
    im = Image.new("RGBA", (w, a + d + 4), (0, 0, 0, 0)); dr = ImageDraw.Draw(im); x = 0
    for c, cw in zip(t, ws): dr.text((x, 0), c, font=f, fill=color); x += cw + tracking
    return im.crop(im.getbbox())

def card(content, pad=26, radius=26, alpha=238):
    w, h = content.width + 2 * pad, content.height + 2 * pad
    out = Image.new("RGBA", (w + 60, h + 60), (0, 0, 0, 0))
    sh = Image.new("L", out.size, 0); ImageDraw.Draw(sh).rounded_rectangle((30, 38, 30 + w, 38 + h), radius, fill=140)
    out.paste(Image.new("RGBA", out.size, (0, 0, 0, 255)), (0, 0), sh.filter(ImageFilter.GaussianBlur(14)))
    ImageDraw.Draw(out).rounded_rectangle((30, 30, 30 + w, 30 + h), radius, fill=WHITE + (alpha,))
    out.alpha_composite(content, (30 + pad, 30 + pad)); return out

def banner():
    l1 = text("SUNDAY · JANUARY 10, 2027 · 6 PM", SAIRA, 66, NAVY)
    l2 = text("PHILADELPHIA", SAIRA, 76, RED)
    l3 = text("KESWICK THEATRE · 291 N KESWICK AVE, GLENSIDE, PA", MONT, 21, NAVY, tracking=3)
    l4 = text("TICKETS ON AXS.COM", MONTB, 22, WHITE, tracking=4)
    maxw = 960
    ls = [l.resize((maxw, int(l.height * maxw / l.width)), Image.LANCZOS) if l.width > maxw else l for l in (l1, l2, l3)]
    pill = Image.new("RGBA", (l4.width + 44, l4.height + 26), (0, 0, 0, 0))
    ImageDraw.Draw(pill).rounded_rectangle((0, 0, pill.width - 1, pill.height - 1), pill.height // 2, fill=RED + (255,))
    pill.alpha_composite(l4, (22, 13))
    gaps = [6, 9, 11]; cw = max(l.width for l in ls + [pill])
    ch = sum(l.height for l in ls) + pill.height + sum(gaps)
    c = Image.new("RGBA", (cw, ch), (0, 0, 0, 0)); y = 0
    for l, g in zip(ls + [pill], gaps + [0]):
        c.alpha_composite(l, ((cw - l.width) // 2, y)); y += l.height + g
    bc = card(c, pad=16)
    full = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    y_bottom = H - 60                               # below the edit's own captions (they end ~y 1580)
    full.alpha_composite(bc, ((W - bc.width) // 2, y_bottom - bc.height + 30))
    return full

def recolor(im):
    """Text only, no card: navy text -> white (readable on dark video), red brightened, soft dark shadow."""
    a = np.asarray(im, np.float32); r, g, bl = a[..., 0], a[..., 1], a[..., 2]
    navy = bl >= r
    a[..., 0] = np.where(navy, 255, np.minimum(255, r * 1.15 + 20)); a[..., 1] = np.where(navy, 255, g + 25)
    a[..., 2] = np.where(navy, 255, bl + 25)
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), "RGBA")
    out = Image.new("RGBA", (im.width + 40, im.height + 40), (0, 0, 0, 0))
    sh = Image.new("RGBA", out.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, 255), (20, 22), im.getchannel("A"))
    sh.putalpha(sh.getchannel("A").filter(ImageFilter.GaussianBlur(6)).point(lambda v: min(255, int(v * 1.8))))
    out.alpha_composite(sh); out.alpha_composite(im, (20, 20)); return out

def tour_row(name, maxw=1000, maxh=None):
    maxh = maxh or int(TOP_H * 0.6)
    """The tour list re-laid out horizontally (3 dates side by side) so it stays a thin band above faces."""
    im = Image.open(os.path.join(B, name)).convert("RGBA")
    blocks = [im.crop((0, y0, im.width, y1)) for y0, y1 in ((89, 403), (495, 810), (901, 1215))]
    blocks = [b.crop(b.getbbox()) for b in blocks]
    gap = 70; w = sum(b.width for b in blocks) + gap * 2; h = max(b.height for b in blocks)
    row = Image.new("RGBA", (w, h), (0, 0, 0, 0)); x = 0
    for b in blocks: row.alpha_composite(b, (x, 0)); x += b.width + gap
    sc = min(maxw / w, maxh / h); row = row.resize((int(w * sc), int(h * sc)), Image.LANCZOS)
    return recolor(row)

def logos():
    lg = Image.open(os.path.join(B, "logo_2977_zedek.png")).convert("RGBA"); lg = lg.crop(lg.getbbox())
    hh = TOP_H - 10; lg = lg.resize((int(lg.width * hh / lg.height), hh), Image.LANCZOS)  # hh follows TOP_H
    return [(lg, 7.0), (tour_row("tour_dates.png"), 6.0), (lg, 7.0), (tour_row("tour_cities.png"), 6.0)]

def ease(x): x = min(1, max(0, x)); return 1 - (1 - x) ** 3

def logo_cycle(path):
    seq = logos(); total = sum(d for _, d in seq); n = int(round(total * FPS))
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{TOP_H}", "-r", str(FPS), "-i", "-",
           "-c:v", "qtrle", "-pix_fmt", "argb", path]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    starts = np.cumsum([0] + [d for _, d in seq])
    for i in range(n):
        t = i / FPS; k = int(np.searchsorted(starts, t, side="right") - 1); im0, d = seq[k]; u = t - starts[k]
        a_in, a_out = ease(u / 0.5), min(1, max(0, (d - u) / 0.4))
        sc = (0.86 + 0.14 * ease(u / 0.55)) * (1 + 0.04 * (1 - a_out))
        alpha = a_in * a_out
        fr = Image.new("RGBA", (W, TOP_H), (0, 0, 0, 0))
        if alpha > 0.003:
            im = im0.resize((max(1, int(im0.width * sc)), max(1, int(im0.height * sc))), Image.BICUBIC)
            if alpha < 0.999:
                a = np.asarray(im.getchannel("A"), np.float32) * alpha; im = im.copy(); im.putalpha(Image.fromarray(a.astype(np.uint8)))
            fr.alpha_composite(im, ((W - im.width) // 2, max(0, (TOP_H - im.height) // 2 - int(8 * (1 - a_out)))))
        p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait()

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("inp"); ap.add_argument("out"); ap.add_argument("--hide-from", type=float, default=None)
    ap.add_argument("--top-y", type=int, default=12); ap.add_argument("--top-h", type=int, default=210)
    a = ap.parse_args()
    global TOP_H; TOP_H = a.top_h
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.inp],
                               capture_output=True, text=True).stdout)
    end = a.hide_from if a.hide_from else dur
    tmp = a.out + "_tmp"; os.makedirs(tmp, exist_ok=True)
    bpng = os.path.join(tmp, "banner.png"); banner().save(bpng)
    lmov = os.path.join(tmp, "logos.mov"); logo_cycle(lmov)
    fc = (f"[1:v]format=rgba,fade=t=in:st=0.3:d=0.6:alpha=1,fade=t=out:st={end - 0.5:.2f}:d=0.5:alpha=1[ban];"
          f"[2:v]format=rgba,fade=t=in:st=0.2:d=0.5:alpha=1,fade=t=out:st={end - 0.5:.2f}:d=0.5:alpha=1[lg];"
          f"[0:v][ban]overlay=0:0:enable='lte(t,{end:.2f})'[v1];[v1][lg]overlay=0:{a.top_y}:enable='lte(t,{end:.2f})':shortest=1[v]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.inp, "-loop", "1", "-framerate", "30", "-t", f"{dur:.3f}", "-i", bpng,
                    "-stream_loop", "-1", "-i", lmov, "-filter_complex", fc, "-map", "[v]", "-map", "0:a?",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "copy",
                    "-movflags", "+faststart", "-t", f"{dur:.3f}", a.out], check=True)
    for f in os.listdir(tmp): os.remove(os.path.join(tmp, f))
    os.rmdir(tmp); print("done", a.out)

if __name__ == "__main__":
    main()
