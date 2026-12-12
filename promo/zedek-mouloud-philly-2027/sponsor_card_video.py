"""Short sponsor video from a single vertical clip + the sponsor's business card.
 body : clip upscaled to 1080x1920, date banner at the bottom, 2977 tour logo in the top-right corner
 end  : 'Thank you to our sponsor' card with the business card + concert info + AXS
 audio: sponsor's voice, Zedek Mouloud music low underneath, rising on the end card
 then : MUXICO logo intro/outro (logo_sting.process)
Usage: python3 sponsor_card_video.py clip.mov card.jpg out.mp4 [--start 0.9] [--end-card 6]"""
import os, sys, argparse, subprocess, shutil
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import engine as E
import sponsor_branding as SB
import logo_sting as LS

W, H, FPS = 1080, 1920, 30
ROOT = os.path.dirname(os.path.abspath(__file__))
MUSIC = os.path.join(ROOT, "media", "music_yennayer.mp3")

def ease(x): x = min(1, max(0, x)); return 1 - (1 - x) ** 3

def corner_logo():
    lg = Image.open(os.path.join(SB.B, "logo_2977_zedek.png")).convert("RGBA"); lg = lg.crop(lg.getbbox())
    w = 250; lg = lg.resize((w, int(lg.height * w / lg.width)), Image.LANCZOS)
    sh = Image.new("RGBA", (lg.width + 30, lg.height + 30), (0, 0, 0, 0))
    a = lg.getchannel("A").filter(ImageFilter.GaussianBlur(6)).point(lambda v: int(v * 0.7))
    sh.paste((0, 0, 0, 255), (15, 17), a); sh.alpha_composite(lg, (15, 15))
    full = Image.new("RGBA", (W, H), (0, 0, 0, 0)); full.alpha_composite(sh, (W - sh.width - 18, 22)); return full

def end_card_frames(card_path, dur, path):
    card = Image.open(card_path).convert("RGB"); cw = 960
    card = card.resize((cw, int(card.height * cw / card.width)), Image.LANCZOS)
    m = Image.new("L", card.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, card.width - 1, card.height - 1), 26, fill=255)
    cardr = Image.new("RGBA", card.size); cardr.paste(card, (0, 0), m)
    yy = np.linspace(0, 1, H)[:, None, None]
    bg = (np.array([10, 18, 40]) * (1 - yy) + np.array([29, 43, 107]) * yy).astype(np.uint8) * np.ones((1, W, 1), np.uint8)
    bg = Image.fromarray(bg, "RGB").convert("RGBA")
    GOLD = (214, 178, 106)
    def T(t, font, size, col, tr=0): return SB.text(t, font, size, col, tracking=tr)
    head = T("THANK YOU TO OUR SPONSOR", SB.MONTB, 34, GOLD, 8)
    l1 = T("ZEDEK MOULOUD", SB.SAIRA, 110, (255, 255, 255)); l2 = T("LIVE IN PHILADELPHIA · YENNAYER 2977", SB.MONTB, 30, GOLD, 5)
    l3 = T("SUNDAY · JANUARY 10, 2027 · 6 PM", SB.SAIRA, 74, (255, 255, 255))
    l4 = T("KESWICK THEATRE · 291 N KESWICK AVE, GLENSIDE, PA", SB.MONT, 26, (220, 224, 236), 3)
    pt = T("TICKETS ON AXS.COM", SB.MONTB, 34, (255, 255, 255), 5)
    pill = Image.new("RGBA", (pt.width + 70, pt.height + 40), (0, 0, 0, 0))
    ImageDraw.Draw(pill).rounded_rectangle((0, 0, pill.width - 1, pill.height - 1), pill.height // 2, fill=SB.RED + (255,))
    pill.alpha_composite(pt, (35, 20))
    # card shadow
    shadow = Image.new("RGBA", (cardr.width + 80, cardr.height + 80), (0, 0, 0, 0))
    shadow.paste((0, 0, 0, 255), (40, 52), m.filter(ImageFilter.GaussianBlur(0)))
    shadow.putalpha(shadow.getchannel("A").filter(ImageFilter.GaussianBlur(20)).point(lambda v: int(v * 0.6)))
    dy = 70
    items = [(head, 300 + dy, 0.10), (shadow, 340 + dy, 0.25), (cardr, 380 + dy, 0.25), (l1, 1000 + dy, 0.55), (l2, 1135 + dy, 0.65),
             (l3, 1235 + dy, 0.75), (l4, 1335 + dy, 0.85), (pill, 1420 + dy, 0.95)]
    cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           *LS.X264, "-an", path]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(int(round(dur * FPS))):
        t = i / FPS; fr = bg.copy()
        for im, y, st in items:
            u = ease((t - st) / 0.6)
            if u <= 0: continue
            sc = 0.94 + 0.06 * u
            j = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.BICUBIC) if sc < 0.999 else im
            if u < 0.999:
                a = np.asarray(j.getchannel("A"), np.float32) * u; j = j.copy(); j.putalpha(Image.fromarray(a.astype(np.uint8)))
            fr.alpha_composite(j, ((W - j.width) // 2, int(y + 30 * (1 - u))))
        fade = min(1, (dur - t) / 0.5)          # fade to black at the very end
        out = fr.convert("RGB")
        if fade < 1: out = Image.fromarray((np.asarray(out, np.float32) * fade).astype(np.uint8))
        p.stdin.write(out.tobytes())
    p.stdin.close(); p.wait()

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("clip"); ap.add_argument("card"); ap.add_argument("out")
    ap.add_argument("--start", type=float, default=0.9); ap.add_argument("--end-card", type=float, default=6.0)
    ap.add_argument("--music-db", type=float, default=-22.0); ap.add_argument("--end-swell", type=float, default=0.55)
    a = ap.parse_args()
    a.out = os.path.abspath(a.out); tmp = a.out + "_tmp"; os.makedirs(tmp, exist_ok=True)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.clip],
                               capture_output=True, text=True).stdout) - a.start
    ban = os.path.join(tmp, "banner.png"); SB.banner().save(ban)
    body = os.path.join(tmp, "body.mp4")
    fc = (f"[0:v]scale={W}:{H}:flags=lanczos,eq=contrast=1.03:saturation=0.98,fps={FPS},format=yuv420p[v0];"
          f"[1:v]format=rgba,fade=t=in:st=0.4:d=0.6:alpha=1[b];[v0][b]overlay=0:0[v]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a.start), "-t", f"{dur:.3f}", "-i", a.clip,
                    "-loop", "1", "-framerate", str(FPS), "-t", f"{dur:.3f}", "-i", ban,
                    "-filter_complex", fc, "-map", "[v]", *LS.X264, "-an", body], check=True)
    endc = os.path.join(tmp, "end.mp4"); end_card_frames(a.card, a.end_card, endc)
    lst = os.path.join(tmp, "l.txt")
    with open(lst, "w") as f: f.write(f"file '{body}'\nfile '{endc}'\n")
    vcat = os.path.join(tmp, "vcat.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", vcat], check=True)
    # audio: voice + music bed
    def dec(path, ss=0.0, t=None):
        cmd = ["ffmpeg", "-v", "error", "-ss", str(ss)] + (["-t", str(t)] if t else []) + ["-i", path, "-ac", "2", "-ar", str(E.SR), "-f", "f32le", "-"]
        return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
    voice = dec(a.clip, a.start, dur)
    total = dur + a.end_card; n = int(total * E.SR)
    mus = dec(MUSIC, 0, total + 1)[:n]
    if len(mus) < n: mus = np.pad(mus, ((0, n - len(mus)), (0, 0)))
    tt = np.arange(n) / E.SR
    mb = 10 ** (a.music_db / 20)
    g = np.where(tt < dur - 0.5, mb, mb + (1 - mb) * np.clip((tt - (dur - 0.5)) / 1.0, 0, 1) * a.end_swell)
    g *= np.clip(tt / 1.0, 0, 1) * np.clip((total - tt) / 1.5, 0, 1)
    vr = 10 ** (-14 / 20) / max(1e-6, np.sqrt(np.mean(voice ** 2)) * 3)   # rough voice level before mastering
    mix = mus * g[:, None]; mix[:len(voice)] += voice * min(vr, 4.0)
    wav = os.path.join(tmp, "mix.wav"); E.master(mix, wav)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", vcat, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-shortest", "-movflags", "+faststart", a.out], check=True)
    # MUXICO logo intro + outro
    ltmp = os.path.join(tmp, "logo"); os.makedirs(ltmp, exist_ok=True)
    LS.process(os.path.abspath(a.out), ltmp)
    shutil.rmtree(tmp); print("done", a.out)

if __name__ == "__main__":
    main()
