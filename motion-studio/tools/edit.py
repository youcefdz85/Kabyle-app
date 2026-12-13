#!/usr/bin/env python3
"""Tafsut Motion: the AI edit pipeline.

  python3 tools/edit.py analyze  raw.mp4                 -> raw.analysis.json  (speech segments + transcript)
  python3 tools/edit.py autoplan raw.analysis.json       -> raw.plan.json      (cuts silences + retakes; no graphics yet)
  # Claude (or you) now adds graphics "cues" to the plan, using CATALOG.md
  python3 tools/edit.py compose  raw.plan.json           -> raw.final.mp4

Needs: ffmpeg, node + playwright. Optional: `pip install faster-whisper` for the transcript
(without it you still get silence cuts, but no words, retake detection or captions).
"""
import json, os, re, subprocess, sys, time, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FADE = 0.4  # must match MG.FADE in engine/mg.js
GEOM = {  # must match MG.geometry in engine/mg.js
    "landscape": {"W": 1920, "H": 1080, "split_slot": (1220, 64, 636, 952)},
    "vertical": {"W": 1080, "H": 1920, "split_slot": (56, 1030, 968, 730)},
}
RETAKE_PHRASES = [r"\bi screwed (that )?up\b", r"\blet'?s (re)?start\b", r"\bstart (that )?again\b", r"\bcut (that|this)\b",
                  r"\bone more time\b", r"\bfrom the top\b", r"\bon recommence\b", r"\bje recommence\b", r"\bcoupe[zr]?\b"]


def run(cmd, **kw):
    r = subprocess.run(cmd, text=True, capture_output=True, **kw)
    if r.returncode != 0:
        sys.exit(f"{cmd[0]} failed:\n{r.stderr[-2500:]}")
    return r


def probe(path):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height,r_frame_rate", "-of", "json", path]).stdout
    j = json.loads(out)
    v = next((s for s in j["streams"] if s["codec_type"] == "video"), {})
    return {"duration": float(j["format"]["duration"]), "width": v.get("width"), "height": v.get("height")}


# ------------------------------------------------------------------ analyze
def speech_segments(path, noise_db=-35, min_silence=0.45):
    """Voice activity from ffmpeg silencedetect: the audio drops sharply -> a cut point."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", f"silencedetect=noise={noise_db}dB:d={min_silence}", "-f", "null", "-"],
                       text=True, capture_output=True)
    dur = probe(path)["duration"]
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    segs, cur = [], 0.0
    for i, s in enumerate(starts):
        if s - cur > 0.15:
            segs.append([round(cur, 3), round(s, 3)])
        cur = ends[i] if i < len(ends) else dur
    if dur - cur > 0.15:
        segs.append([round(cur, 3), round(dur, 3)])
    return segs, dur


def transcribe(path, model_size):
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        print("  (faster-whisper not installed: skipping transcript. pip install faster-whisper)")
        return None
    print(f"  transcribing with whisper '{model_size}' ...")
    model = WhisperModel(model_size, device="auto", compute_type="auto")
    segs, info = model.transcribe(path, word_timestamps=True, vad_filter=True)
    out = []
    for s in segs:
        out.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                    "words": [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for w in (s.words or [])]})
    return {"language": info.language, "segments": out}


def cmd_analyze(path, model="small"):
    t0 = time.time()
    segs, dur = speech_segments(path)
    tr = transcribe(path, model)
    # attach text to each speech segment
    blocks = []
    for a, b in segs:
        words = []
        if tr:
            for s in tr["segments"]:
                words += [w for w in s["words"] if a - 0.1 <= (w[1] + w[2]) / 2 <= b + 0.1]
        blocks.append({"start": a, "end": b, "text": " ".join(w[0] for w in words), "words": words})
    res = {"source": os.path.abspath(path), "duration": dur, "probe": probe(path), "language": tr and tr["language"], "blocks": blocks}
    out = re.sub(r"\.[^.]+$", "", path) + ".analysis.json"
    json.dump(res, open(out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"{len(blocks)} speech blocks, {dur:.1f}s source, {time.time()-t0:.1f}s -> {out}")
    return out


# ------------------------------------------------------------------ autoplan
def norm(t):
    return re.sub(r"[^\w\s']", "", t.lower()).split()


def cmd_autoplan(analysis_path, fmt="landscape"):
    a = json.load(open(analysis_path, encoding="utf-8"))
    blocks = a["blocks"]
    keep, dropped = [], []
    for i, b in enumerate(blocks):
        text = b["text"].lower()
        if any(re.search(p, text) for p in RETAKE_PHRASES):
            dropped.append((b, "said a retake phrase"))
            # also drop the botched block just before it
            if keep and keep[-1] is blocks[i - 1]:
                dropped.append((keep.pop(), "botched take before a retake phrase"))
            continue
        nxt = blocks[i + 1] if i + 1 < len(blocks) else None
        if nxt and b["text"] and nxt["text"]:
            w1, w2 = norm(b["text"]), norm(nxt["text"])
            n = min(4, len(w1), len(w2))
            if n >= 3 and w1[:n] == w2[:n]:
                dropped.append((b, "repeated in the next take"))
                continue
        keep.append(b)
    pad = 0.12
    ranges = []
    for b in keep:
        s, e = max(0, b["start"] - pad), min(a["duration"], b["end"] + pad)
        if ranges and s - ranges[-1][1] < 0.25:
            ranges[-1][1] = e
        else:
            ranges.append([round(s, 3), round(e, 3)])
    plan = {
        "source": a["source"], "format": fmt, "keep": ranges,
        "captions": bool(any(b["words"] for b in blocks)),
        "cues": [],
        "_dropped": [{"start": b["start"], "end": b["end"], "text": b["text"], "why": why} for b, why in dropped],
        "_help": "keep = source time ranges to keep. cues[].at = time in the OUTPUT (after cuts). Use output_time() mapping from _timeline.",
        "_timeline": timeline(ranges, a["blocks"]),
    }
    out = analysis_path.replace(".analysis.json", ".plan.json")
    json.dump(plan, open(out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    kept = sum(e - s for s, e in ranges)
    print(f"kept {kept:.1f}s of {a['duration']:.1f}s, dropped {len(dropped)} blocks -> {out}")
    return out


def to_output_time(ranges, t):
    acc = 0.0
    for s, e in ranges:
        if t < s:
            return acc
        if t <= e:
            return acc + (t - s)
        acc += e - s
    return acc


def timeline(ranges, blocks):
    """What is said, at which OUTPUT time: this is what you place graphics against."""
    out = []
    for b in blocks:
        mid = (b["start"] + b["end"]) / 2
        if any(s <= mid <= e for s, e in ranges):
            out.append({"at": round(to_output_time(ranges, b["start"]), 2), "end": round(to_output_time(ranges, b["end"]), 2), "text": b["text"]})
    return out


# ------------------------------------------------------------------ compose
def cmd_compose(plan_path, out=None, crf=18):
    t0 = time.time()
    plan = json.load(open(plan_path, encoding="utf-8"))
    fmt = plan.get("format", "landscape")
    G = GEOM[fmt]
    W, H = G["W"], G["H"]
    src = os.path.join(os.path.dirname(os.path.abspath(plan_path)), os.path.expanduser(plan["source"]))
    base = re.sub(r"\.plan\.json$", "", plan_path)
    work = base + ".build"
    os.makedirs(work, exist_ok=True)
    out = out or base + ".final.mp4"
    ranges = plan.get("keep") or [[0, probe(src)["duration"]]]

    # 1) cut + reframe + loudness-normalise the A-roll
    cut = os.path.join(work, "cut.mp4")
    frame = (f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}" if fmt == "landscape"
             else f"crop='min(iw,ih*9/16)':ih,scale={W}:{H}")
    parts = "".join(f"[0:v]trim={s}:{e},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,areverse,afade=t=in:d=0.03,areverse[a{i}];"
                    for i, (s, e) in enumerate(ranges))
    cat = "".join(f"[v{i}][a{i}]" for i in range(len(ranges)))
    fc = f"{parts}{cat}concat=n={len(ranges)}:v=1:a=1[cv][ca];[cv]{frame},fps=30,setsar=1[v];[ca]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    print(f"1/3 cutting {len(ranges)} segments ...")
    run(["ffmpeg", "-y", "-i", src, "-filter_complex", fc, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
         "-c:a", "aac", "-b:a", "192k", "-ar", "48000", cut])
    total = probe(cut)["duration"]

    # 2) captions cue from word timings (mapped to output time)
    cues = list(plan.get("cues", []))
    if plan.get("captions"):
        ana_path = base + ".analysis.json"
        if os.path.exists(ana_path):
            words = []
            for b in json.load(open(ana_path, encoding="utf-8"))["blocks"]:
                for w, s, e in b["words"]:
                    if any(rs <= (s + e) / 2 <= re_ for rs, re_ in ranges):
                        words.append([w, round(to_output_time(ranges, s), 2), round(to_output_time(ranges, e), 2)])
            if words:
                cues.append({"at": 0, "template": "captions", "layout": "overlay", "duration": round(total, 2),
                             "props": {"words": words, "perLine": 3 if fmt == "vertical" else 5}})
    # captions should sit above everything: render them last
    cues.sort(key=lambda c: (c["template"] == "captions", c["at"]))

    # 3) render the graphics
    gfx_dir = os.path.join(work, "gfx")
    if cues:
        gplan = os.path.join(work, "gfx-plan.json")
        json.dump({"format": fmt, "cues": cues, **({"style": plan["style"]} if "style" in plan else {})}, open(gplan, "w", encoding="utf-8"))
        print(f"2/3 rendering {len(cues)} graphics ...")
        subprocess.run(["node", os.path.join(ROOT, "tools", "render.mjs"), "plan", gplan, "--out", gfx_dir, "--jobs", str(plan.get("jobs", 3))], check=True)
        meta = json.load(open(os.path.join(gfx_dir, "gfx.json"), encoding="utf-8"))["cues"]
    else:
        meta = []

    # 4) composite: base -> (face in slot) -> graphic, for each cue
    print("3/3 compositing ...")
    inputs = ["-i", cut]
    for m in meta:
        inputs += ["-i", m["file"]]
    splits = sum(1 for m in meta if m["layout"] == "split")
    fc = [f"[0:v]format=yuv420p,split={splits + 1}[base]" + "".join(f"[f{k}]" for k in range(splits)) if splits else "[0:v]null[base]"]
    cur, k = "base", 0
    for i, m in enumerate(meta):
        at, D = float(m["at"]), float(m["duration"])
        if m["layout"] == "split":
            x, y, w, h = G["split_slot"]
            asp = w / h
            ypos = "(ih-oh)*0.3" if fmt == "vertical" else "(ih-oh)/2"
            fc.append(f"[f{k}]crop='min(iw,ih*{asp:.4f})':'min(ih,iw/{asp:.4f})':(iw-ow)/2:{ypos},scale={w}:{h},format=rgba,"
                      f"fade=t=in:st={at}:d={FADE}:alpha=1,fade=t=out:st={at + D - FADE:.3f}:d={FADE}:alpha=1[face{k}]")
            fc.append(f"[{cur}][face{k}]overlay={x}:{y}:enable='between(t,{at},{at + D})'[s{k}]")
            cur = f"s{k}"
            k += 1
        fc.append(f"[{i + 1}:v]setpts=PTS-STARTPTS+{at}/TB[g{i}]")
        fc.append(f"[{cur}][g{i}]overlay=0:0:eof_action=pass:enable='between(t,{at},{at + D})'[o{i}]")
        cur = f"o{i}"
    fc.append(f"[{cur}]format=yuv420p[vout]")
    run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[vout]", "-map", "0:a", "-c:v", "libx264", "-preset", "medium",
         "-crf", str(crf), "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", out])
    print(f"done in {time.time() - t0:.1f}s: {total:.1f}s video, {len(meta)} graphics -> {out}")
    return out


if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    c, arg = sys.argv[1], sys.argv[2]
    if c == "analyze":
        cmd_analyze(arg, *(sys.argv[3:4] or []))
    elif c == "autoplan":
        cmd_autoplan(arg, *(sys.argv[3:4] or []))
    elif c == "compose":
        cmd_compose(arg, *(sys.argv[3:4] or []))
    else:
        print(__doc__)
