/* Tafsut Motion — engine.
   Animations are not CSS keyframes: each template registers "tweens" and the
   engine computes every frame from the time alone (seek(t)). That makes a
   frame-exact render possible: frame 137 always looks the same. */
(function () {
  const MG = (window.MG = { templates: {}, FADE: 0.4 });
  MG.define = (name, def) => (MG.templates[name] = Object.assign({ name, duration: 5, layouts: ["full", "split"] }, def));

  const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  MG.ease = {
    linear: (t) => t,
    out: (t) => 1 - Math.pow(1 - t, 3),
    out5: (t) => 1 - Math.pow(1 - t, 5),
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    back: (t) => { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    spring: (t) => (t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -9 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1),
  };
  const lerp = (a, b, p) => a + (b - a) * p;
  MG.lerp = lerp;

  const ICONS = {
    bolt: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
    money: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v4M18 10v4",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14a7 7 0 0 1 4 7",
    check: "M20 6 9 17l-5-5",
    video: "M3 6h12v12H3zM15 10l6-3v10l-6-3",
    globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
    star: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z",
    warn: "M12 3 2 20h20L12 3zM12 10v4M12 17h.01",
    heart: "M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z",
    code: "m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
    spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
    phone: "M7 2h10v20H7zM11 18h2",
    mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
    rocket: "M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12zM15 9h.01",
    target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
    book: "M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6M20 4v14h-6",
    cart: "M3 4h2l2.5 11h11L21 7H6.5M9 20h.01M18 20h.01",
    play: "M6 4l14 8-14 8z",
    layers: "m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
    scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.1 7.9 20 20M8.1 16.1 20 4",
  };
  MG.icons = ICONS;

  function makeCtx(card, D) {
    const tweens = [];
    const ctx = {
      D,
      card,
      /* h("div.cls1.cls2", children or text) */
      h(sel, ...kids) {
        const [tag, ...cls] = sel.split(".");
        const e = document.createElement(tag || "div");
        if (cls.length) e.className = cls.join(" ");
        for (const k of kids.flat()) {
          if (k == null || k === false) continue;
          if (typeof k === "string" || typeof k === "number") e.appendChild(document.createTextNode(String(k)));
          else if (k instanceof Node) e.appendChild(k);
          else if (typeof k === "object") for (const a in k) a === "style" ? Object.assign(e.style, k[a]) : e.setAttribute(a, k[a]);
        }
        return e;
      },
      html(sel, markup) { const e = ctx.h(sel); e.innerHTML = markup; return e; },
      icon(name) {
        const d = ICONS[name] || ICONS.spark;
        const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon");
        s.innerHTML = `<path d="${d}"/>`;
        return s;
      },
      /* Rich text: "Make *money* with ~old way~" -> words that can be staggered,
         *x* = highlighted, ~x~ = struck through, _x_ = accent colour. */
      rich(text, sel = "div.headline") {
        const root = ctx.h(sel);
        const words = [], marks = [], strikes = [];
        const re = /(\*[^*]+\*|~[^~]+~|_[^_]+_|\S+)/g;
        const src = String(text);
        const ms = [...src.matchAll(re)];
        const parts = ms.map((m) => m[0]);
        parts.forEach((part, i) => {
          let kind = null, inner = part;
          if (/^\*.*\*$/.test(part)) { kind = "hl"; inner = part.slice(1, -1); }
          else if (/^~.*~$/.test(part)) { kind = "strike"; inner = part.slice(1, -1); }
          else if (/^_.*_$/.test(part)) { kind = "acc"; inner = part.slice(1, -1); }
          let holder = root;
          if (kind) {
            holder = ctx.h("span." + (kind === "hl" ? "hl" : kind === "acc" ? "acc" : "strk"));
            if (kind === "strike") Object.assign(holder.style, { position: "relative", display: "inline-block", whiteSpace: "pre" });
            root.appendChild(holder);
            (kind === "hl" ? marks : kind === "strike" ? strikes : []).push(holder);
          }
          inner.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { holder.appendChild(document.createTextNode(w)); return; }
            const s = ctx.h("span.w", w); holder.appendChild(s); words.push(s);
          });
          if (kind === "strike") {
            const line = ctx.h("span", { style: { position: "absolute", left: "-2%", top: "52%", height: ".09em", background: "var(--a1)", borderRadius: "9px", width: "0%" } });
            holder.appendChild(line); holder._line = line;
          }
          // keep a space only where the original text had one ("*word*:" stays glued)
          if (i < parts.length - 1 && /\s/.test(src.slice(ms[i].index + part.length, ms[i + 1].index))) root.appendChild(document.createTextNode(" "));
        });
        root._words = words; root._marks = marks; root._strikes = strikes;
        return root;
      },
      tw(el, start, dur, fn, ease = "out", key = "main") {
        tweens.push({ el, start, dur: Math.max(dur, 1e-4), fn, ease: typeof ease === "function" ? ease : MG.ease[ease] || MG.ease.out, key });
        return el;
      },
      // --- presets ---
      fade(el, start, dur = 0.5) { return ctx.tw(el, start, dur, (p, e) => { e.style.opacity = p; }); },
      rise(el, start, dur = 0.7, dist = 0.55) {
        return ctx.tw(el, start, dur, (p, e) => { e.style.opacity = clamp(p * 1.6); e.style.transform = `translateY(${(1 - p) * dist}em)`; }, "out5");
      },
      slide(el, start, dur = 0.7, from = -1) {
        return ctx.tw(el, start, dur, (p, e) => { e.style.opacity = clamp(p * 1.8); e.style.transform = `translateX(${(1 - p) * from * 8}%)`; }, "out5");
      },
      pop(el, start, dur = 0.6) {
        return ctx.tw(el, start, dur, (p, e) => { e.style.opacity = clamp(p * 3); e.style.transform = `scale(${lerp(0.4, 1, p)})`; }, "back");
      },
      words(el, start, step = 0.06, dur = 0.6) {
        (el._words || []).forEach((w, i) => ctx.rise(w, start + i * step, dur, 0.45));
        const end = start + (el._words || []).length * step + dur * 0.5;
        (el._marks || []).forEach((m, i) => ctx.tw(m, end + i * 0.2, 0.55, (p, e) => e.style.setProperty("--hl-p", p * 100 + "%"), "inOut"));
        (el._strikes || []).forEach((s, i) => ctx.tw(s._line, end + i * 0.2, 0.5, (p, e) => { e.style.width = p * 104 + "%"; }, "inOut"));
        return end;
      },
      count(el, start, dur, from, to, fmt) {
        const f = fmt || ((v) => Math.round(v).toLocaleString("en-US"));
        return ctx.tw(el, start, dur, (p, e) => { e.textContent = f(lerp(from, to, p)); }, "out", "txt");
      },
      type(el, text, start, cps = 32, caret) {
        const dur = text.length / cps;
        ctx.tw(el, start, dur, (p, e) => { e.textContent = text.slice(0, Math.round(p * text.length)); }, "linear", "txt");
        if (caret) ctx.tw(caret, start, ctx.D, (p, e, raw, t) => { e.style.opacity = (t > start + dur + 0.6) ? 0 : (Math.floor(t * 2.2) % 2 ? 0.15 : 1); }, "linear");
        return start + dur;
      },
      draw(path, start, dur = 1) {
        path.setAttribute("pathLength", "1");
        path.style.strokeDasharray = "1 1";
        return ctx.tw(path, start, dur, (p, e) => { e.style.strokeDashoffset = 1 - p; }, "inOut");
      },
      scaleX(el, start, dur = 0.8, origin = "left") {
        el.style.transformOrigin = origin + " center";
        return ctx.tw(el, start, dur, (p, e) => { e.style.transform = `scaleX(${p})`; }, "inOut");
      },
      scaleY(el, start, dur = 0.6) {
        return ctx.tw(el, start, dur, (p, e) => { e.style.transform = `scaleY(${p})`; }, "inOut");
      },
      fmt(v, d = 0, pre = "", suf = "") {
        const s = Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
        return pre + s + suf;
      },
    };
    ctx._tweens = tweens;
    return ctx;
  }

  function seekAll(tweens, t) {
    // per (element, key): apply the latest tween that has started, or the first one.
    const groups = new Map();
    for (const tw of tweens) {
      let g = groups.get(tw.el);
      if (!g) groups.set(tw.el, (g = new Map()));
      let arr = g.get(tw.key);
      if (!arr) g.set(tw.key, (arr = []));
      arr.push(tw);
    }
    for (const g of groups.values())
      for (const arr of g.values()) {
        let pick = arr[0];
        for (const tw of arr) if (tw.start <= t && tw.start >= pick.start) pick = tw;
        const raw = clamp((t - pick.start) / pick.dur);
        pick.fn(pick.ease(raw), pick.el, raw, t);
      }
  }

  // Geometry of the card and the face slot for each layout / format.
  MG.geometry = function (layout, format) {
    const V = format === "vertical";
    if (layout === "overlay") return { card: { left: 0, top: 0, width: V ? 1080 : 1920, height: V ? 1920 : 1080 } };
    if (!V) {
      if (layout === "split") return { card: { left: 64, top: 64, width: 1124, height: 952 }, slot: { left: 1220, top: 64, width: 636, height: 952 } };
      return { card: { left: 64, top: 64, width: 1792, height: 952 } };
    }
    if (layout === "split") return { card: { left: 56, top: 150, width: 968, height: 840 }, slot: { left: 56, top: 1030, width: 968, height: 730 } };
    return { card: { left: 56, top: 220, width: 968, height: 1300 } };
  };

  function rrect(r, rad) {
    const { left: x, top: y, width: w, height: h } = r;
    return `M${x + rad} ${y} H${x + w - rad} A${rad} ${rad} 0 0 1 ${x + w} ${y + rad} V${y + h - rad} A${rad} ${rad} 0 0 1 ${x + w - rad} ${y + h} H${x + rad} A${rad} ${rad} 0 0 1 ${x} ${y + h - rad} V${y + rad} A${rad} ${rad} 0 0 1 ${x + rad} ${y} Z`;
  }

  /* spec = { template, props, layout: full|split|overlay, format: landscape|vertical, style, rendering } */
  MG.mount = function (host, spec) {
    const def = MG.templates[spec.template];
    if (!def) throw new Error("Unknown template: " + spec.template);
    const props = Object.assign({}, def.sample, spec.props || {});
    let layout = spec.layout || (def.layouts.includes("overlay") ? "overlay" : "full");
    if (!def.layouts.includes(layout)) layout = def.layouts[0];
    const format = spec.format || "landscape";
    const D = Number(props.duration || def.duration);
    host.innerHTML = "";

    const stage = document.createElement("div");
    stage.className = "mg-stage" + (format === "vertical" ? " vertical" : "") + (layout === "overlay" ? " overlay transparent" : spec.rendering ? " transparent" : "") + (spec.rendering ? " rendering" : "");
    host.appendChild(stage);
    const applied = window.MGStyle.apply(stage, spec.style);
    const geo = MG.geometry(layout, format);
    const W = format === "vertical" ? 1080 : 1920, H = format === "vertical" ? 1920 : 1080;

    const root = document.createElement("div");
    root.className = "mg-root";
    Object.assign(root.style, { position: "absolute", inset: 0 });
    stage.appendChild(root);

    if (layout !== "overlay") {
      const bg = document.createElement("div");
      bg.className = "mg-bg";
      bg.style.background = "var(--bg)";
      const inner = document.createElement("div");
      inner.className = "mg-bg";
      bg.appendChild(inner);
      if (geo.slot) bg.style.clipPath = `path(evenodd, "M0 0 H${W} V${H} H0 Z ${rrect(geo.slot, applied.style.radius ?? 28)}")`;
      root.appendChild(bg);
    }
    const frame = document.createElement("div");
    frame.className = "mg-frame";
    root.appendChild(frame);
    const card = document.createElement("div");
    card.className = "mg-card";
    // Phones are small: on 9:16, zoom the card so text reads at arm's length.
    const Z = format === "vertical" && layout !== "overlay" ? 1.45 : 1;
    Object.assign(card.style, { left: geo.card.left + "px", top: geo.card.top + "px", width: geo.card.width + "px", height: geo.card.height + "px" });
    if (Z !== 1) card.style.setProperty("--k", Z);
    if (Z !== 1) { card.style.left = geo.card.left + "px"; card.style.top = geo.card.top + "px"; }
    frame.appendChild(card);
    let slotEl = null;
    if (geo.slot) {
      slotEl = document.createElement("div");
      slotEl.className = "mg-slot";
      slotEl.textContent = "YOUR FACE";
      Object.assign(slotEl.style, { left: geo.slot.left + "px", top: geo.slot.top + "px", width: geo.slot.width + "px", height: geo.slot.height + "px", background: spec.rendering ? "transparent" : "" });
      frame.appendChild(slotEl);
    }

    const ctx = makeCtx(card, D);
    ctx.props = props; ctx.layout = layout; ctx.format = format; ctx.style = applied;
    def.build(ctx, props);

    if (layout !== "overlay") {
      const st = applied.style;
      if (st.mark) {
        const m = document.createElement("div");
        m.className = "mg-mark";
        m.innerHTML = (st.motif ? window.MGStyle.yaz("var(--a1)").replace("<svg", "<svg") : "") + `<span>${String(st.mark).replace(/[<>&]/g, "")}</span>`;
        Object.assign(m.style, { right: "3.2cqmin", bottom: "2.6cqmin" });
        card.appendChild(m);
        ctx.fade(m, 0.5, 0.6);
      }
      // card entrance; the motif band draws itself across
      ctx.tw(card, 0, 0.75, (p, e) => { e.style.transform = `translateY(${(1 - p) * 3}%) scale(${lerp(0.965, 1, p)})`; e.style.setProperty("--band-p", p * 100 + "%"); }, "out5", "enter");
      if (slotEl) ctx.tw(slotEl, 0.1, 0.75, (p, e) => { e.style.transform = `translateX(${(1 - p) * 6}%)`; }, "out5", "enter");
    }
    // whole-scene fade in/out (linear, so the compositor can match it exactly)
    const F = MG.FADE, exit = props.exit !== false;
    ctx.tw(root, 0, D, (p, e, raw, t) => {
      let o = layout === "overlay" ? 1 : Math.min(1, t / F);
      if (exit && layout !== "overlay") o = Math.min(o, Math.max(0, (D - t) / F));
      e.style.opacity = o;
    }, "linear", "scene");

    const api = {
      stage, duration: D, layout, format, slot: geo.slot || null, card: geo.card, width: W, height: H,
      seek(t) { seekAll(ctx._tweens, Math.max(0, Math.min(t, D))); },
    };
    api.seek(0);
    return api;
  };
})();
