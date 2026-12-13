#!/usr/bin/env python3
"""Checks that Tafsut Motion works on this computer.   python tools/check.py

Runs every part once on a generated 12-second test video and prints PASS / FAIL for each step.
Output goes to build/check/ (safe to delete).
"""
import json, os, shutil, subprocess, sys, time, traceback

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "build", "check")
results = []


def step(name):
    def wrap(fn):
        t0 = time.time()
        try:
            msg = fn() or ""
            results.append((True, name, msg))
            print(f"  PASS  {name}  {msg}  ({time.time() - t0:.1f}s)")
        except Exception as e:
            results.append((False, name, str(e)))
            print(f"  FAIL  {name}\n        {str(e).strip()[-800:]}")
        return fn
    return wrap


def sh(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT, **kw)
    if r.returncode != 0:
        raise RuntimeError((r.stderr or r.stdout)[-1500:])
    return r.stdout


print("Tafsut Motion: checking this computer\n")
os.makedirs(OUT, exist_ok=True)


@step("Python 3.9+")
def _():
    if sys.version_info < (3, 9):
        raise RuntimeError("Python " + sys.version.split()[0] + " is too old")
    return sys.version.split()[0]


@step("ffmpeg")
def _():
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise RuntimeError("ffmpeg/ffprobe not found. Install: winget install Gyan.FFmpeg, then reopen PowerShell")
    return sh(["ffmpeg", "-version"]).split("\n")[0][:40]


@step("Node.js 18+")
def _():
    if not shutil.which("node"):
        raise RuntimeError("node not found. Install: winget install OpenJS.NodeJS.LTS")
    v = sh(["node", "-v"]).strip()
    if int(v.lstrip("v").split(".")[0]) < 18:
        raise RuntimeError(v + " is too old")
    return v


@step("Playwright + Chromium")
def _():
    if not os.path.isdir(os.path.join(ROOT, "node_modules", "playwright")):
        raise RuntimeError("Run: npm install   (inside motion-studio)")
    sh(["node", "-e", "require('playwright').chromium.launch().then(b=>b.close())"])
    return "browser starts"


@step("faster-whisper (transcription)")
def _():
    try:
        import faster_whisper  # noqa
    except ImportError:
        raise RuntimeError("Run: python -m pip install faster-whisper")
    from faster_whisper import WhisperModel
    WhisperModel("tiny", device="auto", compute_type="auto")  # small download, proves models can load
    return "model loads"


@step("Graphics stills (28 templates)")
def _():
    d = os.path.join(OUT, "stills")
    sh(["node", "tools/render.mjs", "stills", "--out", d])
    n = len([f for f in os.listdir(d) if f.endswith(".png")])
    if n < 28:
        raise RuntimeError(f"only {n} stills rendered")
    return f"{n} images in build/check/stills"


video = os.path.join(OUT, "test.mp4")


@step("Make a test video")
def _():
    sh(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "testsrc2=s=1920x1080:r=30:d=12",
        "-f", "lavfi", "-i", "aevalsrc='if(lt(mod(t,4),2.8),0.4*sin(2*PI*220*t),0)':s=48000:d=12",
        "-c:v", "libx264", "-preset", "ultrafast", "-c:a", "aac", "-shortest", video])
    return "12s with pauses"


@step("Analyze (cut points)")
def _():
    sh([sys.executable, "tools/edit.py", "analyze", video, "tiny"])
    a = json.load(open(os.path.join(OUT, "test.analysis.json"), encoding="utf-8"))
    if len(a["blocks"]) < 2:
        raise RuntimeError("no pauses detected")
    return f"{len(a['blocks'])} speech blocks"


@step("Autoplan + Kabyle text")
def _():
    sh([sys.executable, "tools/edit.py", "autoplan", os.path.join(OUT, "test.analysis.json"), "vertical"])
    p = os.path.join(OUT, "test.plan.json")
    plan = json.load(open(p, encoding="utf-8"))
    plan["captions"] = False
    plan["cues"] = [
        {"at": 0.3, "template": "define", "layout": "full", "duration": 3.5,
         "props": {"word": "aɣrum", "phonetic": "/a·ɣrum/", "type": "Kabyle · noun", "meaning": "Bread. *Aɣrum n wexxam*: homemade bread."}},
        {"at": 4.5, "template": "stat", "layout": "split", "duration": 3.5},
    ]
    json.dump(plan, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return f"kept {sum(e - s for s, e in plan['keep']):.1f}s of 12s"


@step("Compose final video")
def _():
    sh([sys.executable, "tools/edit.py", "compose", os.path.join(OUT, "test.plan.json")])
    f = os.path.join(OUT, "test.final.mp4")
    if not os.path.exists(f) or os.path.getsize(f) < 50_000:
        raise RuntimeError("no output video")
    return "build/check/test.final.mp4"


ok = sum(1 for r in results if r[0])
print(f"\n{ok}/{len(results)} checks passed.")
if ok == len(results):
    print("Everything works. Watch build/check/test.final.mp4 (vertical, with a Kabyle word card and a face slot).")
else:
    print("Send a screenshot of the FAIL lines to Claude.")
sys.exit(0 if ok == len(results) else 1)
