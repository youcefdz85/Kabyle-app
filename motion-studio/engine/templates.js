/* Tafsut Motion — template library.
   Each template: { duration, sample (default props = documentation), build(ctx, props) }.
   Text props accept *highlight*, ~strike~ and _accent_ markup. */
(function () {
  const D = MG.define;
  const max = (a) => Math.max(...a.map(Number), 1e-9);
  const T0 = 0.35; // content starts after the card has landed

  // -------------------------------------------------------------- text
  D("title", {
    group: "Text", duration: 4.5,
    sample: { kicker: "AI video editing", title: "Everyone is selling a *$100 course*", sub: "Here is the whole system, for free." },
    build(c, p) {
      if (p.kicker) c.card.append(c.rise(c.h("div.kicker", p.kicker), T0));
      const h = c.rich(p.title); c.card.append(h);
      const end = c.words(h, T0 + 0.15, 0.07);
      if (p.sub) c.card.append(c.rise(c.h("div.sub", p.sub), end));
    },
  });

  D("emphasis", {
    group: "Text", duration: 5,
    sample: { stop: "Hiring more editors", start: "Building *one system*" },
    build(c, p) {
      const k1 = c.h("div.kicker", "Stop"); k1.style.color = "var(--muted)";
      const a = c.rich(`~${p.stop}~`, "div.headline.m"); a.style.color = "var(--muted)";
      const k2 = c.h("div.kicker", "Start"); k2.style.marginTop = "6cqh";
      const b = c.rich(p.start, "div.headline");
      c.card.append(k1, a, k2, b);
      c.rise(k1, T0); c.words(a, T0 + 0.1, 0.06);
      c.rise(k2, 1.7); c.words(b, 1.85, 0.07);
    },
  });

  D("quote", {
    group: "Text", duration: 6,
    sample: { quote: "Ideation is expensive for a human. *Selection is cheap.*", author: "Your name", role: "Creator" },
    build(c, p) {
      const mark = c.h("div", "“");
      Object.assign(mark.style, { font: "800 calc(var(--k, 1) * min(25.3cqw, 46.0cqh))/0.7 var(--font-display)", color: "var(--a1)", height: "calc(var(--k, 1) * min(12.65cqw, 23.0cqh))" });
      const q = c.rich(p.quote, "div.headline.m");
      const who = c.h("div.row", c.h("div", { style: { width: "5cqw", height: ".6cqh", background: "var(--a1)", alignSelf: "center", borderRadius: "9px" } }),
        c.h("div", c.h("div", { style: { fontWeight: 800, fontSize: "calc(var(--k, 1) * min(3.45cqw, 6.44cqh))" } }, p.author), c.h("div.label", p.role)));
      who.style.marginTop = "5cqh"; who.style.alignItems = "center";
      c.card.append(mark, q, who);
      c.pop(mark, T0);
      const end = c.words(q, T0 + 0.2, 0.06);
      c.rise(who, end);
    },
  });

  D("define", {
    group: "Text", duration: 5.5,
    sample: { word: "azul", phonetic: "/a·zul/", type: "Kabyle · greeting", meaning: "Hello. Literally: *peace upon you*." },
    build(c, p) {
      const w = c.h("div.headline", p.word); w.style.fontSize = "calc(var(--k, 1) * min(14.95cqw, 27.6cqh))";
      const ph = c.h("div.row", c.h("span.mono.acc", p.phonetic), c.h("span.label", p.type));
      Object.assign(ph.style, { alignItems: "baseline", fontSize: "calc(var(--k, 1) * min(3.45cqw, 6.44cqh))", marginTop: "1cqh" });
      const rule = c.h("div", { style: { height: ".5cqh", background: "var(--a1)", margin: "4cqh 0 3.4cqh", borderRadius: "9px" } });
      const m = c.rich(p.meaning, "div.sub"); m.style.color = "var(--ink)"; m.style.marginTop = "0";
      c.card.append(w, ph, rule, m);
      c.type(w, p.word, T0, 9);
      c.rise(ph, T0 + 0.5); c.scaleX(rule, T0 + 0.7, 0.8); c.words(m, T0 + 1.2, 0.05);
    },
  });

  D("hook", {
    group: "Text", duration: 3.5,
    sample: { number: "3", text: "tools that replaced my *video editor*" },
    build(c, p) {
      const n = c.h("div.num", p.number);
      Object.assign(n.style, { font: "800 calc(var(--k, 1) * min(39.1cqw, 71.3cqh))/0.82 var(--font-display)", color: "var(--a1)" });
      const t = c.rich(p.text, "div.headline.m");
      const wrap = c.h("div.row", n, t); wrap.style.alignItems = "center"; wrap.style.gap = "4cqw";
      if (c.format === "vertical") wrap.style.flexDirection = "column", wrap.style.alignItems = "flex-start";
      c.card.append(wrap);
      c.tw(n, 0.2, 0.7, (q, e) => { e.style.opacity = Math.min(1, q * 3); e.style.transform = `scale(${MG.lerp(2.4, 1, q)}) rotate(${(1 - q) * -8}deg)`; }, "out5");
      c.words(t, 0.55, 0.06);
    },
  });

  D("chapter", {
    group: "Text", duration: 3.5,
    sample: { number: "02", title: "Build your *motion graphics* library" },
    build(c, p) {
      const band = c.h("div", { style: { height: "min(4cqw,7cqh)", backgroundImage: "var(--band)", backgroundSize: "auto 100%", borderRadius: "6px", marginBottom: "5cqh" } });
      const n = c.h("div.mono", `PART ${p.number}`); Object.assign(n.style, { color: "var(--a1)", fontWeight: 700, fontSize: "calc(var(--k, 1) * min(3.45cqw, 6.44cqh))", letterSpacing: ".2em", marginBottom: "2cqh" });
      const t = c.rich(p.title);
      c.card.append(band, n, t);
      c.tw(band, 0.2, 1.1, (q, e) => { e.style.clipPath = `inset(0 ${100 - q * 100}% 0 0)`; }, "inOut");
      c.rise(n, 0.5); c.words(t, 0.65, 0.07);
    },
  });

  D("myth", {
    group: "Text", duration: 6,
    sample: { myth: "You need years of Premiere Pro to edit like a pro", fact: "You need *taste* and a system. The AI does the clicking." },
    build(c, p) {
      const mk = (label, text, good) => {
        const box = c.h("div.panel", c.h("div.kicker", label), c.rich(text, "div.headline.s"));
        box.style.position = "relative"; box.firstChild.style.color = good ? "var(--a3)" : "var(--muted)";
        const stamp = c.h("div", good ? "✓" : "✕");
        Object.assign(stamp.style, { position: "absolute", right: "2.4cqw", top: "2.4cqh", width: "min(7cqw,12cqh)", aspectRatio: 1, borderRadius: "50%", display: "grid", placeItems: "center",
          font: "800 calc(var(--k, 1) * min(4.6cqw, 8.05cqh)) var(--font-display)", background: good ? "var(--a3)" : "var(--a1)", color: "#fff" });
        box.append(stamp);
        return [box, stamp];
      };
      const [m, ms] = mk("Myth", p.myth, false), [f, fs] = mk("Fact", p.fact, true);
      m.lastChild.previousSibling.style.color = "var(--muted)";
      f.style.marginTop = "2.6cqh"; f.style.outline = ".4cqmin solid var(--a3)";
      c.card.append(m, f);
      c.rise(m, T0); c.pop(ms, T0 + 0.8);
      c.rise(f, 2.0); const e = c.words(f.children[1], 2.1, 0.05); c.pop(fs, e);
    },
  });

  // -------------------------------------------------------------- numbers
  D("stat", {
    group: "Numbers", duration: 4.5,
    sample: { kicker: "Views in 30 days", value: 30000000, prefix: "", suffix: "+", decimals: 0, label: "using AI-edited videos only", delta: "▲ 4× last month" },
    build(c, p) {
      if (p.kicker) c.card.append(c.rise(c.h("div.kicker", p.kicker), T0));
      const n = c.h("div.num"); Object.assign(n.style, { font: "800 calc(var(--k, 1) * min(19.55cqw, 39.1cqh))/0.95 var(--font-display)", letterSpacing: "-0.04em" });
      const v = Number(p.value), big = v >= 1e6 && !p.decimals;
      const fmt = (x) => big ? c.fmt(x / 1e6, x / 1e6 < 10 ? 1 : 0, p.prefix, "M" + (p.suffix || "")) : c.fmt(x, p.decimals || 0, p.prefix, p.suffix);
      c.card.append(n); c.count(n, T0, 1.6, 0, v, fmt); c.rise(n, T0, 0.6);
      if (p.label) c.card.append(c.rise(c.h("div.sub", p.label), T0 + 0.5));
      if (p.delta) { const d = c.h("div.chip", p.delta); d.style.marginTop = "3.6cqh"; c.card.append(d); c.pop(d, 1.9); }
    },
  });

  D("donut", {
    group: "Numbers", duration: 4.5,
    sample: { value: 73, label: "of viewers drop off in the first *30 seconds*", sub: "So your hook is the whole video." },
    build(c, p) {
      const NS = "http://www.w3.org/2000/svg";
      const wrap = c.h("div.donut");
      const svg = document.createElementNS(NS, "svg"); svg.setAttribute("viewBox", "0 0 100 100");
      svg.innerHTML = `<circle cx="50" cy="50" r="42" fill="none" stroke="var(--card2)" stroke-width="11"/><circle class="arc" cx="50" cy="50" r="42" fill="none" stroke="var(--a1)" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100"/>`;
      const num = c.h("div.donut-num", "0%");
      wrap.append(svg, num);
      const txt = c.h("div", c.rich(p.label, "div.headline.s"), p.sub ? c.h("div.sub", p.sub) : null);
      const row = c.h("div.donut-wrap", wrap, txt);
      c.card.append(row);
      c.pop(wrap, T0 - 0.1, 0.7);
      c.tw(svg.querySelector(".arc"), T0 + 0.2, 1.5, (q, e) => e.setAttribute("stroke-dasharray", `${q * p.value} 100`), "inOut");
      c.count(num, T0 + 0.2, 1.5, 0, p.value, (x) => Math.round(x) + "%");
      const e = c.words(txt.firstChild, T0 + 0.6, 0.05);
      if (txt.children[1]) c.rise(txt.children[1], e);
    },
  });

  D("bars", {
    group: "Numbers", duration: 5,
    sample: { title: "Hours to edit one 10-min video", unit: "h", highlight: 3, items: [{ label: "Freelancer", value: 12 }, { label: "Agency", value: 8 }, { label: "Premiere + me", value: 6 }, { label: "AI pipeline", value: 0.5 }] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const box = c.h("div.bars"), m = max(p.items.map((i) => i.value));
      p.items.forEach((it, i) => {
        const on = i === Number(p.highlight);
        const val = c.h("span.bar-val", "0");
        const fill = c.h("div.bar-fill" + (on ? ".on" : ""), val);
        const row = c.h("div.bar-row", c.h("div.bar-label", it.label), c.h("div.bar-track", fill));
        if (on) row.firstChild.style.color = "var(--a1)";
        box.append(row);
        const s = T0 + 0.35 + i * 0.16;
        c.rise(row, s, 0.5);
        c.tw(fill, s + 0.1, 1.1, (q, e) => { e.style.width = Math.max(0.8, (it.value / m) * 78 * q) + "%"; }, "out5");
        const dec = it.value % 1 ? 1 : 0;
        c.count(val, s + 0.1, 1.1, 0, it.value, (x) => c.fmt(x, dec, p.prefix || "", p.unit || ""));
      });
      c.card.append(box);
    },
  });

  D("columns", {
    group: "Numbers", duration: 5,
    sample: { title: "Followers, month by month", highlight: 5, prefix: "", suffix: "k", items: [{ label: "Jan", value: 2 }, { label: "Feb", value: 3.5 }, { label: "Mar", value: 6 }, { label: "Apr", value: 11 }, { label: "May", value: 24 }, { label: "Jun", value: 48 }] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const box = c.h("div.cols"), m = max(p.items.map((i) => i.value));
      box.style.paddingTop = "6cqh";
      p.items.forEach((it, i) => {
        const on = i === Number(p.highlight);
        const val = c.h("div.col-val", "0"); const bar = c.h("div.col-bar" + (on ? ".on" : ""), val);
        const item = c.h("div.col-item", bar, c.h("div.col-label", it.label));
        box.append(item);
        const s = T0 + 0.3 + i * 0.12;
        c.tw(bar, s, 1, (q, e) => { e.style.height = (it.value / m) * 80 * q + "%"; }, "out5");
        c.count(val, s, 1, 0, it.value, (x) => c.fmt(x, it.value % 1 ? 1 : 0, p.prefix || "", p.suffix || ""));
        c.fade(item.lastChild, s, 0.4);
      });
      c.card.append(box);
    },
  });

  D("line", {
    group: "Numbers", duration: 5,
    sample: { title: "Revenue after switching to *AI edits*", points: [3, 4, 3.6, 5, 6.2, 5.8, 8, 10.5, 13, 17], start: "Jan", end: "Oct", callout: "$17k / mo" },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const NS = "http://www.w3.org/2000/svg";
      const pts = p.points.map(Number), m = max(pts), n = pts.length;
      const W = 1000, H = c.format === "vertical" ? 700 : 400;
      const xy = pts.map((v, i) => [20 + (i / (n - 1)) * (W - 60), H - 20 - (v / m) * (H - 60)]);
      let d = `M${xy[0][0]} ${xy[0][1]}`;
      for (let i = 1; i < n; i++) { const [x0, y0] = xy[i - 1], [x1, y1] = xy[i], cx = (x0 + x1) / 2; d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`; }
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); Object.assign(svg.style, { width: "100%", flex: 1, minHeight: 0, marginTop: "3cqh", overflow: "visible" });
      const [lx, ly] = xy[n - 1];
      svg.innerHTML = `<defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--a1)" stop-opacity=".35"/><stop offset="1" stop-color="var(--a1)" stop-opacity="0"/></linearGradient></defs>
        ${[0.25, 0.5, 0.75].map((f) => `<line x1="20" x2="${W - 40}" y1="${20 + f * (H - 40)}" y2="${20 + f * (H - 40)}" stroke="var(--ink)" stroke-opacity=".08" stroke-width="2"/>`).join("")}
        <path class="area" d="${d} L${lx} ${H} L${xy[0][0]} ${H}Z" fill="url(#lg)" opacity="0"/>
        <path class="ln" d="${d}" fill="none" stroke="var(--a1)" stroke-width="7" stroke-linecap="round"/>
        <circle class="dot" cx="${lx}" cy="${ly}" r="13" fill="var(--a1)" stroke="var(--card)" stroke-width="6" opacity="0"/>`;
      c.card.append(svg);
      const ends = c.h("div.spec-ends", c.h("span", p.start || ""), c.h("span", p.end || "")); ends.style.marginTop = "1.4cqh";
      c.card.append(ends); c.fade(ends, T0 + 0.3);
      c.draw(svg.querySelector(".ln"), T0 + 0.3, 1.8);
      c.fade(svg.querySelector(".area"), T0 + 1.4, 0.8);
      c.pop(svg.querySelector(".dot"), T0 + 2.0, 0.5);
      svg.querySelector(".dot").style.transformOrigin = `${lx}px ${ly}px`;
      if (p.callout) {
        const tip = c.h("div.spec-tip", p.callout);
        Object.assign(tip.style, { position: "absolute", right: "6cqw", top: c.format === "vertical" ? "18cqh" : "22cqh", background: "var(--a1)", color: "var(--on-a1)", fontSize: "calc(var(--k, 1) * min(3.91cqw, 6.9cqh))" });
        c.card.append(tip); c.pop(tip, T0 + 2.2);
      }
    },
  });

  D("funnel", {
    group: "Numbers", duration: 5,
    sample: { title: "Where my clients come from", stages: [{ label: "Viewers", value: "120k" }, { label: "Profile visits", value: "9k" }, { label: "DMs", value: "640" }, { label: "Calls", value: "48" }, { label: "Clients", value: "11" }] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const f = c.h("div.funnel"), n = p.stages.length;
      const cols = ["var(--a1)", "var(--a2)", "var(--a3)", "var(--a4)"];
      p.stages.forEach((s, i) => {
        const el = c.h("div.fstage", c.h("span", s.label), c.h("span.mono", s.value));
        Object.assign(el.style, { width: 100 - (i / Math.max(1, n - 1)) * 48 + "%", background: cols[i % 4] });
        if (i % 4 === 3) el.style.color = "#fff";
        f.append(el);
        c.tw(el, T0 + 0.3 + i * 0.18, 0.6, (q, e) => { e.style.opacity = Math.min(1, q * 2); e.style.transform = `scaleX(${MG.lerp(0.6, 1, q)})`; }, "out5");
      });
      c.card.append(f);
    },
  });

  D("price", {
    group: "Numbers", duration: 5.5,
    sample: { title: "What one edit costs me", currency: "$", lines: [{ label: "Cloud render", amount: 0.32 }, { label: "AI tokens", amount: 0.85 }, { label: "Music license", amount: 0 }], total: "Per video" },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const box = c.h("div.lines"); let sum = 0;
      p.lines.forEach((l, i) => {
        sum += Number(l.amount);
        const r = c.h("div.line", c.h("span", l.label), c.h("span.dots"), c.h("span.mono", c.fmt(l.amount, 2, p.currency)));
        box.append(r); c.rise(r, T0 + 0.4 + i * 0.25);
      });
      const tv = c.h("span.mono.acc", "0");
      const tot = c.h("div.line.total", c.h("span", p.total || "Total"), c.h("span.dots"), tv);
      box.append(tot); c.card.append(box);
      const s = T0 + 0.5 + p.lines.length * 0.25;
      c.rise(tot, s); c.count(tv, s + 0.1, 1, 0, sum, (x) => c.fmt(x, 2, p.currency));
    },
  });

  D("ranking", {
    group: "Numbers", duration: 5.5,
    sample: { title: "Highest-paying skills in 2027", items: [{ name: "AI automation", value: "$145k" }, { name: "Video systems", value: "$118k" }, { name: "Copywriting", value: "$96k" }, { name: "Sales", value: "$90k" }] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const box = c.h("div.rows");
      p.items.forEach((it, i) => {
        const r = c.h("div.rrow" + (i === 0 ? ".on" : ""), c.h("span.rk", "#" + (i + 1)), c.h("span", it.name), c.h("span.rv", it.value || ""));
        box.append(r);
      });
      // reveal from last to first: #1 lands last
      [...box.children].reverse().forEach((r, i) => c.slide(r, T0 + 0.4 + i * 0.28, 0.6, -1));
      c.card.append(box);
    },
  });

  D("spectrum", {
    group: "Numbers", duration: 4.5,
    sample: { title: "How much editing skill you need now", left: "None", right: "Expert", value: 18, tip: "Just taste" },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.m"), T0));
      const knob = c.h("div.spec-knob"), tipIn = c.h("div.spec-tip", p.tip || "");
      Object.assign(tipIn.style, { position: "static", transform: "none" });
      const tip = c.h("div", tipIn); Object.assign(tip.style, { position: "absolute", bottom: "calc(100% + 3.6cqh)", transform: "translateX(-50%)" });
      const track = c.h("div.spec-track"); const spec = c.h("div.spec", track, knob, tip);
      const ends = c.h("div.spec-ends", c.h("span", p.left), c.h("span", p.right));
      c.card.append(spec, ends);
      c.scaleX(track, T0 + 0.3, 0.8); c.fade(ends, T0 + 0.5);
      c.tw(knob, T0 + 0.9, 1.4, (q, e) => { const x = MG.lerp(96, p.value, q); e.style.left = x + "%"; tip.style.left = x + "%"; e.style.opacity = Math.min(1, q * 4); }, "inOut");
      c.pop(tipIn, T0 + 2.2);
    },
  });

  // -------------------------------------------------------------- structure
  D("steps", {
    group: "Structure", duration: 6,
    sample: { title: "The whole AI edit, in 4 steps", steps: [{ title: "Record", text: "Talk to the camera. Mistakes are fine." }, { title: "Cut", text: "Silences and retakes removed." }, { title: "Graphics", text: "Matched to what you say." }, { title: "Render", text: "In the cloud, while you rest." }] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const box = c.h("div.steps");
      const line = c.h("div.steps-line"); line.style.left = "4%"; line.style.right = "8%"; box.append(line);
      c.scaleX(line, T0 + 0.3, 0.4 + p.steps.length * 0.4, "left");
      p.steps.forEach((s, i) => {
        const st = c.h("div.step", c.h("div.step-n", String(i + 1)), c.h("div", c.h("div.step-t", s.title), s.text ? c.h("div.step-d", s.text) : null));
        box.append(st);
        const t = T0 + 0.4 + i * 0.4;
        c.pop(st.firstChild, t); c.rise(st.lastChild, t + 0.15);
        c.tw(st, t + 0.25, 0.01, (q, e) => e.classList.toggle("on", q >= 1), "linear");
      });
      c.card.append(box);
    },
  });

  D("checklist", {
    group: "Structure", duration: 5.5,
    sample: { title: "What you actually need", items: ["A phone camera", "Claude Code (about $20/mo)", "One afternoon to set up", "Zero editing experience"] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const box = c.h("div.checks");
      p.items.forEach((it, i) => {
        const svg = '<svg viewBox="0 0 24 24"><path d="M5 12.5 10 17 19 7"/></svg>';
        const b = c.html("div.check-box", svg);
        const row = c.h("div.check", b, c.h("span", it));
        box.append(row);
        const t = T0 + 0.4 + i * 0.42;
        c.rise(row, t);
        c.draw(b.querySelector("path"), t + 0.25, 0.35);
        c.tw(row, t + 0.25, 0.01, (q, e) => e.classList.toggle("done", q >= 1), "linear", "cls");
      });
      c.card.append(box);
    },
  });

  D("tree", {
    group: "Structure", duration: 5,
    sample: { root: "You", children: [{ label: "Cutting agent", sub: "removes retakes" }, { label: "Graphics agent", sub: "builds visuals" }, { label: "Render agent", sub: "exports video" }] },
    build(c, p) {
      const t = c.h("div.tree"); const r = c.h("div.node.root", p.root);
      const v = c.h("div.tree-v"); const kids = c.h("div.tree-kids");
      const n = p.children.length;
      const bar = c.h("div.tree-bar"); bar.style.left = 50 / n + "%"; bar.style.right = 50 / n + "%"; kids.append(bar);
      t.append(r, v, kids);
      if (p.title) c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      c.card.append(t);
      c.pop(r, T0); c.scaleY(v, T0 + 0.45, 0.35); c.scaleX(bar, T0 + 0.75, 0.5, "center");
      p.children.forEach((k, i) => {
        const stub = c.h("div.tree-v"); stub.style.height = "4cqh";
        const nd = c.h("div.node", k.label, k.sub ? c.h("small", k.sub) : null);
        const col = c.h("div.tree-kid", stub, nd); kids.append(col);
        c.scaleY(stub, T0 + 1.15, 0.3); c.pop(nd, T0 + 1.35 + i * 0.15);
      });
    },
  });

  D("timeline", {
    group: "Structure", duration: 6,
    sample: { title: "My first year", events: [{ date: "Jan", text: "First video, 40 views" }, { date: "Apr", text: "Built the AI pipeline" }, { date: "Jul", text: "First client, $800" }, { date: "Dec", text: "100k followers" }] },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const V = c.format === "vertical" || c.layout === "split";
      const box = c.h("div"); Object.assign(box.style, { position: "relative", marginTop: "6cqh", display: "flex", flexDirection: V ? "column" : "row", gap: V ? "3.4cqh" : "2cqw" });
      const line = c.h("div"); Object.assign(line.style, V ? { position: "absolute", left: "1.4cqw", top: "1cqh", bottom: "1cqh", width: ".6cqw", minWidth: "4px", background: "var(--card2)", transformOrigin: "top" } : { position: "absolute", left: 0, right: 0, top: "1.6cqh", height: ".8cqh", background: "var(--card2)", transformOrigin: "left" });
      box.append(line);
      V ? c.scaleY(line, T0 + 0.3, 1.2) : c.scaleX(line, T0 + 0.3, 1.2);
      p.events.forEach((ev, i) => {
        const dot = c.h("div"); Object.assign(dot.style, { width: "min(3.4cqw,6cqh)", aspectRatio: 1, borderRadius: "50%", background: i === p.events.length - 1 ? "var(--a1)" : "var(--ink)", border: ".6cqmin solid var(--card)", flex: "none", position: "relative", zIndex: 1 });
        const txt = c.h("div", c.h("div.mono.acc", ev.date), c.h("div", ev.text));
        Object.assign(txt.firstChild.style, { fontWeight: 700, fontSize: "calc(var(--k, 1) * min(2.76cqw, 5.06cqh))", marginBottom: ".6cqh" });
        Object.assign(txt.lastChild.style, { fontWeight: 600, fontSize: "calc(var(--k, 1) * min(3.1cqw, 5.75cqh))", lineHeight: 1.2 });
        const item = c.h("div", dot, txt); Object.assign(item.style, V ? { display: "flex", gap: "3cqw", alignItems: "center" } : { flex: 1, display: "flex", flexDirection: "column", gap: "2.6cqh" });
        box.append(item);
        const t = T0 + 0.4 + i * 0.3; c.pop(dot, t); c.rise(txt, t + 0.1);
      });
      c.card.append(box);
    },
  });

  D("versus", {
    group: "Structure", duration: 6,
    sample: { title: "", winner: "right", left: { name: "Old way", points: ["2 weeks per video", "$400 per edit", "Endless revisions"] }, right: { name: "AI pipeline", points: ["Done while you sleep", "$0.50 per edit", "Same style, every time"] } },
    build(c, p) {
      if (p.title) c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const side = (s, win, dir) => {
        const el = c.h("div.vs-side" + (win ? ".win" : ""), c.h("div.vs-name", s.name));
        s.points.forEach((pt) => el.append(c.h("div.vs-pt", c.h("span", win ? "✓" : "–"), c.h("span", pt))));
        if (win) [...el.querySelectorAll(".vs-pt > span:first-child")].forEach((x) => (x.style.color = "var(--a3)"));
        return el;
      };
      const L = side(p.left, p.winner === "left"), R = side(p.right, p.winner === "right");
      const badge = c.h("div.vs-badge", "VS");
      const vs = c.h("div.vs", L, c.h("div.vs-mid", badge), R);
      if (!p.title) vs.style.marginTop = "0";
      c.card.append(vs);
      c.slide(L, T0, 0.7, -1); c.pop(badge, T0 + 0.5); c.slide(R, T0 + 0.6, 0.7, 1);
      [...L.querySelectorAll(".vs-pt")].forEach((x, i) => c.rise(x, T0 + 0.9 + i * 0.2));
      [...R.querySelectorAll(".vs-pt")].forEach((x, i) => c.rise(x, T0 + 1.6 + i * 0.25));
    },
  });

  D("beforeafter", {
    group: "Structure", duration: 6,
    sample: { before: { label: "Before", items: ["Film", "Edit for 8 hours", "Post once a week"] }, after: { label: "After", items: ["Film", "Coffee while AI edits", "Post every day"] } },
    build(c, p) {
      const mk = (s, after) => {
        const box = c.h("div.panel.grow", c.h("div.kicker", s.label));
        if (!after) box.firstChild.style.color = "var(--muted)";
        else box.style.outline = ".4cqmin solid var(--a1)";
        const lines = s.items.map((it) => c.rich(after ? it : `~${it}~`, "div.headline.s"));
        lines.forEach((l) => { l.style.marginTop = "1.6cqh"; if (!after) l.style.color = "var(--muted)"; box.append(l); });
        return [box, lines];
      };
      const [b, bl] = mk(p.before, false), [a, al] = mk(p.after, true);
      const row = c.h("div.row", b, a); row.style.flex = "1"; row.style.alignItems = "stretch";
      if (c.format === "vertical" || c.layout === "split") row.style.flexDirection = "column";
      c.card.append(row);
      c.rise(b, T0); bl.forEach((l, i) => c.words(l, T0 + 0.3 + i * 0.35, 0.04));
      c.rise(a, 2.2); al.forEach((l, i) => c.words(l, 2.45 + i * 0.35, 0.05));
    },
  });

  D("tiles", {
    group: "Structure", duration: 5,
    sample: { title: "3 ways to get paid", tiles: [{ icon: "video", title: "Your own channel", text: "Ad revenue + sponsors" }, { icon: "users", title: "Edit for creators", text: "Monthly retainers" }, { icon: "bolt", title: "Sell the system", text: "Set it up for brands" }] },
    build(c, p) {
      if (p.title) c.card.append(c.rise(c.rich(p.title, "div.headline.s"), T0));
      const g = c.h("div.tiles"); g.style.setProperty("--n", p.tiles.length);
      if (c.layout === "split" && p.tiles.length > 2) g.style.setProperty("--n", 1);
      p.tiles.forEach((t, i) => {
        const tile = c.h("div.tile", c.icon(t.icon), c.h("div", c.h("div.tile-t", t.title), t.text ? c.h("div.tile-d", t.text) : null));
        g.append(tile); c.pop(tile, T0 + 0.35 + i * 0.18, 0.6);
      });
      c.card.append(g);
    },
  });

  D("poll", {
    group: "Structure", duration: 5.5,
    sample: { question: "How long do you spend editing one video?", options: [{ label: "Under 1 hour", value: 12 }, { label: "1–5 hours", value: 41 }, { label: "A whole day", value: 47 }], highlight: 2 },
    build(c, p) {
      c.card.append(c.rise(c.rich(p.question, "div.headline.s"), T0));
      const box = c.h("div.rows");
      p.options.forEach((o, i) => {
        const fill = c.h("div"); Object.assign(fill.style, { position: "absolute", inset: 0, width: "0%", background: i === Number(p.highlight) ? "var(--a1)" : "color-mix(in srgb, var(--ink) 12%, transparent)", borderRadius: "inherit" });
        const pc = c.h("span.rv", "0%");
        const r = c.h("div.rrow", fill, c.h("span", { style: { position: "relative" } }, o.label), pc);
        Object.assign(r.style, { position: "relative", overflow: "hidden" }); pc.style.position = "relative";
        if (i === Number(p.highlight)) r.style.color = "var(--on-a1)";
        box.append(r);
        const t = T0 + 0.4 + i * 0.15; c.rise(r, t);
        c.tw(fill, 1.4, 1.2, (q, e) => (e.style.width = q * o.value + "%"), "out5");
        c.count(pc, 1.4, 1.2, 0, o.value, (x) => Math.round(x) + "%");
      });
      c.card.append(box);
    },
  });

  // -------------------------------------------------------------- UI / media
  D("prompt", {
    group: "UI", duration: 6.5,
    sample: { app: "Claude Code", prompt: "Cut my retakes and add motion graphics in my style", reply: "Found 3 retakes and 41s of silence. Placing 6 graphics…" },
    build(c, p) {
      const body = c.h("div.win-body");
      const win = c.h("div.win", c.h("div.win-bar", c.h("i"), c.h("i"), c.h("i"), c.h("span", { style: { marginLeft: "1cqw" } }, p.app)), body);
      const userText = c.h("span"); const caret = c.h("span.caret");
      const user = c.h("div.msg-user", userText, caret);
      const ai = c.h("div.msg-ai"); const aiText = c.h("span");
      const spark = c.h("span.acc", "✦ "); ai.append(spark, aiText);
      body.append(user, ai);
      c.card.append(win);
      c.rise(win, 0.15, 0.6);
      c.fade(user, T0 + 0.1, 0.2);
      const e = c.type(userText, p.prompt, T0 + 0.2, 30, caret);
      c.fade(ai, e + 0.5, 0.3);
      c.type(aiText, p.reply, e + 0.7, 45);
    },
  });

  D("headline", {
    group: "UI", duration: 5,
    sample: { source: "Tech Daily", logo: "T", tag: "BREAKING", date: "Dec 2026", headline: "AI now edits *more videos* than humans do", sub: "Creators report 10× output with the same team." },
    build(c, p) {
      const src = c.h("div.news-src", c.h("div.news-logo", p.logo || p.source[0]), c.h("div", c.h("div", p.source), c.h("div.label", p.date || "")), p.tag ? c.h("div.news-tag", p.tag) : null);
      const h = c.rich(p.headline, "div.headline.m");
      const news = c.h("div.news", src, h, p.sub ? c.h("div.sub", p.sub) : null);
      news.querySelector(".sub") && (news.querySelector(".sub").style.marginTop = 0);
      c.card.append(news);
      c.rise(src, T0); if (p.tag) c.pop(src.lastChild, T0 + 0.4);
      const e = c.words(h, T0 + 0.3, 0.05);
      if (p.sub) c.rise(news.lastChild, e);
    },
  });

  // -------------------------------------------------------------- overlays (on top of your face)
  D("lowerthird", {
    group: "Overlay", duration: 4.5, layouts: ["overlay"],
    sample: { name: "Your Name", role: "AI video editor" },
    build(c, p) {
      const bar = c.h("div.l3-bar"); const box = c.h("div.l3-box", c.h("div.l3-name", p.name), c.h("div.l3-role", p.role));
      const l3 = c.h("div.l3", bar, box); c.card.append(l3);
      c.tw(bar, 0, 0.45, (q, e) => (e.style.transform = `scaleY(${q})`), "out5", "in");
      c.tw(box, 0.15, 0.6, (q, e) => (e.style.clipPath = `inset(0 ${100 - q * 100}% 0 0)`), "out5", "in");
      c.rise(box.firstChild, 0.3); c.rise(box.lastChild, 0.45);
      c.tw(l3, c.D - 0.5, 0.45, (q, e) => { e.style.opacity = 1 - q; e.style.transform = `translateX(${-q * 4}%)`; }, "inOut", "out");
    },
  });

  D("captions", {
    group: "Overlay", duration: 4, layouts: ["overlay"],
    // words: [text, start, end] in seconds, relative to the start of this graphic
    sample: { words: [["Everyone", 0.0, 0.4], ["is", 0.4, 0.55], ["selling", 0.55, 0.9], ["an", 0.9, 1.0], ["AI", 1.0, 1.3], ["editing", 1.3, 1.7], ["course.", 1.7, 2.2], ["Here's", 2.4, 2.7], ["mine,", 2.7, 3.1], ["free.", 3.1, 3.8]], perLine: 3, size: 0 },
    build(c, p) {
      const words = p.words.map((w) => (Array.isArray(w) ? { w: w[0], s: +w[1], e: +w[2] } : w));
      const per = p.perLine || 3;
      // group words into chunks; break early on punctuation or long pauses
      const chunks = []; let cur = [];
      words.forEach((w, i) => {
        cur.push(w);
        const next = words[i + 1];
        if (cur.length >= per || /[.!?,]$/.test(w.w) || !next || next.s - w.e > 0.35) { chunks.push(cur); cur = []; }
      });
      const box = c.h("div.caps"); c.card.append(box);
      if (p.size) box.style.setProperty("--cap-size", p.size + "px");
      else if (c.format === "vertical") box.style.setProperty("--cap-size", "96px");
      chunks.forEach((ch, ci) => {
        const s = ch[0].s, e = ci < chunks.length - 1 ? chunks[ci + 1][0].s : ch[ch.length - 1].e + 0.3;
        const els = ch.map((w) => c.h("span.cw", w.w));
        const group = c.h("span", { style: { display: "contents" } }, els);
        box.append(group);
        els.forEach((el, wi) => {
          const w = ch[wi];
          c.tw(el, 0, c.D, (q, x, raw, t) => {
            const vis = t >= s && t < e;
            x.style.display = vis ? "inline-block" : "none";
            if (!vis) return;
            const k = Math.min(1, Math.max(0, (t - w.s) / 0.12));
            x.classList.toggle("on", t >= w.s && t < w.e + 0.05);
            const sc = t < w.s ? 1 : MG.lerp(1.18, 1, MG.ease.out(k));
            x.style.transform = `scale(${sc})`;
            x.style.opacity = t < w.s ? 0.55 : 1;
          }, "linear");
        });
      });
    },
  });
})();
