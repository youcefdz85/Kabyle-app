"""Adds the manager's branding to any finished video, without re-editing it:
 - the "2977 · Celebrating Yennayer · Zedek Mouloud" logo, top
 - a LARGE persistent Philadelphia date banner, bottom (date, time, venue, tickets)
Picture is composited with ffmpeg (audio copied untouched).
Usage: python3 brand_overlay.py in.mp4 out.mp4 [--start 2.0] [--end-trim 2.5]
  --start / --end-trim: keep the branding off the MUXICO logo intro/outro (seconds)."""
import os, sys, subprocess, json, argparse
from PIL import Image, ImageDraw, ImageFilter
import engine as E
from engine import text_layer, fit_text

NAVY2 = (29, 43, 107); RED2 = (186, 40, 46); WHITE = (255, 255, 255)
LOGO = os.path.join(E.ROOT, "media", "branding", "logo_2977_zedek.png")

def overlay(W, H):
    tall = H / W > 1.6                                   # 9:16; otherwise 4:5 / 1:1 / 16:9 (less vertical room)
    s = W / 1080 if tall else min(W, H) / 1080 * 0.82
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    # top logo
    lg = Image.open(LOGO).convert("RGBA")
    lw = int(W * 0.46) if tall else int(min(W, H) * 0.26)
    lg = lg.resize((lw, int(lg.height * lw / lg.width)), Image.LANCZOS)
    im.alpha_composite(lg, ((W - lw) // 2, int(H * 0.035)) if tall else (int(W * 0.03), int(H * 0.02)))   # top-left corner off 9:16
    # bottom date banner (above the social-app UI zone)
    l1 = fit_text("SUNDAY · JANUARY 10, 2027", "Black", int(70 * s), WHITE, 1, int(W * 0.9), shadow=False)
    l2 = fit_text("6:00 PM · KESWICK THEATRE · GLENSIDE, PA", "Bold", int(40 * s), (240, 214, 150), 2, int(W * 0.9), shadow=False)
    l3 = fit_text("TICKETS ON AXS.COM", "Black", int(34 * s), WHITE, 4, int(W * 0.9), shadow=False)
    pad = int(18 * s); bh = l1.height + l2.height + l3.height + pad * 2 - int(30 * s)
    bw = int(W * 0.94); x0 = (W - bw) // 2
    y_bottom = int(H * (0.80 if tall else 0.92)); y0 = y_bottom - bh
    band = Image.new("RGBA", (bw, bh), (0, 0, 0, 0)); d = ImageDraw.Draw(band)
    d.rounded_rectangle((0, 0, bw - 1, bh - 1), int(22 * s), fill=NAVY2 + (232,))
    d.rounded_rectangle((0, 0, bw - 1, int(10 * s)), int(4 * s), fill=RED2 + (255,))
    sh = Image.new("RGBA", (bw + 60, bh + 60), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((30, 38, 30 + bw, 38 + bh), int(22 * s), fill=(0, 0, 0, 150))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)), (x0 - 30, y0 - 30))
    im.alpha_composite(band, (x0, y0))
    y = y0 + pad - int(8 * s)
    for l in (l1, l2):
        im.alpha_composite(l, ((W - l.width) // 2, y)); y += l.height - int(14 * s)
    pill_w = l3.width + int(30 * s); pill_h = int(54 * s)
    pill = Image.new("RGBA", (pill_w, pill_h), (0, 0, 0, 0)); ImageDraw.Draw(pill).rounded_rectangle((0, 0, pill_w - 1, pill_h - 1), pill_h // 2, fill=RED2 + (255,))
    pill.alpha_composite(l3, ((pill_w - l3.width) // 2, (pill_h - l3.height) // 2 + 1))
    im.alpha_composite(pill, ((W - pill_w) // 2, y0 + bh - pill_h // 2))
    return im

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("inp"); ap.add_argument("out")
    ap.add_argument("--start", type=float, default=0.0); ap.add_argument("--end-trim", type=float, default=0.0)
    a = ap.parse_args()
    pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration",
                                    "-of", "json", a.inp], capture_output=True, text=True).stdout)
    W, H = pr["streams"][0]["width"], pr["streams"][0]["height"]; dur = float(pr["format"]["duration"])
    png = a.out + ".overlay.png"; overlay(W, H).save(png)
    t0, t1 = a.start, dur - a.end_trim
    vf = (f"[1:v]format=rgba,fade=t=in:st={t0}:d=0.5:alpha=1,fade=t=out:st={max(t0, t1 - 0.4)}:d=0.4:alpha=1[ov];"
          f"[0:v][ov]overlay=0:0:enable='between(t,{t0},{t1})'[v]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.inp, "-loop", "1", "-t", f"{dur:.3f}", "-i", png, "-filter_complex", vf,
                    "-map", "[v]", "-map", "0:a?", "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p",
                    "-c:a", "copy", "-movflags", "+faststart", a.out], check=True)
    os.remove(png); print("done", a.out)

if __name__ == "__main__":
    main()
