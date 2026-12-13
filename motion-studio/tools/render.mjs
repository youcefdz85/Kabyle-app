#!/usr/bin/env node
/* Tafsut Motion — renderer.
 *
 *   node tools/render.mjs stills  [--format vertical] [--layout split] [--out build/stills]
 *        one PNG per template + contact.png  (quick visual check of the whole library)
 *   node tools/render.mjs cue  cue.json  out.mov   [--format vertical]
 *        one graphic -> transparent .mov (PNG codec, alpha)
 *   node tools/render.mjs plan plan.json  --out build/gfx  [--jobs 3]
 *        every cue in an edit plan -> build/gfx/cue-XX.mov  (+ gfx.json with timings/slots)
 *
 * Style comes from ./style.json if present (download it from studio.html), else the Tafsut default.
 */
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf("--" + n); return i >= 0 ? argv[i + 1] : d; };
const positional = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--")));
const [cmd] = positional;

function loadStyle() {
  const p = flag("style", path.join(ROOT, "style.json"));
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : {};
}

const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]));
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rsp.writeHead(404); return rsp.end(); }
      rsp.writeHead(200, { "content-type": MIME[path.extname(f)] || "application/octet-stream" });
      fs.createReadStream(f).pipe(rsp);
    });
    srv.listen(0, "127.0.0.1", () => res(srv));
  });
}

async function newPage(browser, base, format) {
  const V = format === "vertical";
  const page = await browser.newPage({ viewport: { width: V ? 1080 : 1920, height: V ? 1920 : 1080 }, deviceScaleFactor: 1 });
  await page.goto(base + "/player.html");
  return page;
}

async function renderCue(page, spec, out, fps) {
  const meta = await page.evaluate((s) => window.__mount(s), { ...spec, rendering: true });
  await page.evaluate(() => document.fonts.ready);
  const frames = Math.round(meta.duration * fps);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "png", "-framerate", String(fps), "-i", "-",
    "-c:v", "png", "-pix_fmt", "rgba", out], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((r, j) => ff.on("close", (c) => (c === 0 ? r() : j(new Error("ffmpeg failed: " + out)))));
  const clip = { x: 0, y: 0, width: meta.width, height: meta.height };
  for (let i = 0; i < frames; i++) {
    await page.evaluate((t) => window.__seek(t), i / fps);
    const buf = await page.screenshot({ clip, omitBackground: true, type: "png" });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  await done;
  return { ...meta, frames, file: out };
}

async function main() {
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();
  const style = loadStyle();
  const fps = Number(flag("fps", 30));
  try {
    if (cmd === "stills") {
      const format = flag("format", "landscape"), layout = flag("layout", "full");
      const outDir = path.resolve(flag("out", path.join(ROOT, "build", "stills")));
      fs.mkdirSync(outDir, { recursive: true });
      const page = await newPage(browser, base, format);
      const list = await page.evaluate(() => window.__templates());
      const only = flag("only");
      for (const t of list) {
        if (only && !only.split(",").includes(t.name)) continue;
        const meta = await page.evaluate((s) => window.__mount(s), { template: t.name, layout, format, style });
        const at = Number(flag("at", 0)) || Math.max(0, meta.duration - 0.5);
        await page.evaluate((x) => window.__seek(x), at);
        await page.screenshot({ path: path.join(outDir, `${t.name}.png`), clip: { x: 0, y: 0, width: meta.width, height: meta.height } });
        process.stdout.write(t.name + " ");
      }
      console.log("\n-> " + outDir);
    } else if (cmd === "cue") {
      const spec = JSON.parse(fs.readFileSync(positional[1], "utf8"));
      const format = flag("format", spec.format || "landscape");
      const page = await newPage(browser, base, format);
      const r = await renderCue(page, { ...spec, format, style: spec.style || style }, positional[2] || "cue.mov", fps);
      console.log(JSON.stringify(r));
    } else if (cmd === "plan") {
      const plan = JSON.parse(fs.readFileSync(positional[1], "utf8"));
      const format = plan.format || "landscape";
      const outDir = path.resolve(flag("out", "build/gfx"));
      fs.mkdirSync(outDir, { recursive: true });
      const jobs = Number(flag("jobs", 3));
      const cues = plan.cues || [];
      const results = new Array(cues.length);
      let next = 0;
      const t0 = Date.now();
      await Promise.all(Array.from({ length: Math.min(jobs, cues.length) }, async () => {
        const page = await newPage(browser, base, format);
        while (next < cues.length) {
          const i = next++;
          const c = cues[i];
          const out = path.join(outDir, `cue-${String(i).padStart(2, "0")}.mov`);
          const props = { ...(c.props || {}) };
          if (c.duration) props.duration = c.duration;
          const r = await renderCue(page, { template: c.template, props, layout: c.layout, format, style: plan.style || style }, out, fps);
          results[i] = { ...r, at: c.at, template: c.template };
          console.log(`  [${i + 1}/${cues.length}] ${c.template} ${r.duration}s`);
        }
        await page.close();
      }));
      fs.writeFileSync(path.join(outDir, "gfx.json"), JSON.stringify({ format, fps, cues: results }, null, 2));
      console.log(`rendered ${cues.length} graphics in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outDir}`);
    } else {
      console.log("usage: render.mjs stills | cue <cue.json> <out.mov> | plan <plan.json> --out <dir>");
    }
  } finally {
    await browser.close();
    srv.close();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
