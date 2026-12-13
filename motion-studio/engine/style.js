/* Tafsut Motion — the style system.
   A "style" is a small JSON object: { palette, fonts, card, bg, radius, motif, mark }.
   Every template reads its colours and fonts only from the CSS variables set here,
   so changing one line of style.json restyles your whole library. */
(function () {
  const S = (window.MGStyle = {});

  // Dark palettes first: most people watch at night.
  // a1 = main accent, a2 = second accent, a3 = "good / done", a4 = extra.
  S.palettes = {
    tafsut:    { name: "Tafsut",      bg: "#15110E", card: "#221C17", card2: "#2F2721", ink: "#F6EEE2", muted: "#B4A797", a1: "#E8553A", a2: "#F3B33D", a3: "#22A68B", a4: "#3D72B0" },
    djurdjura: { name: "Djurdjura",   bg: "#0D1320", card: "#152034", card2: "#1E2C45", ink: "#EDF2F8", muted: "#9AABC4", a1: "#7CCBFF", a2: "#FFC857", a3: "#5DDC9A", a4: "#FF7A7A" },
    argile:    { name: "Argile",      bg: "#EDE3D3", card: "#FBF6EE", card2: "#EFE5D6", ink: "#241A13", muted: "#6F6155", a1: "#C2412D", a2: "#D9921A", a3: "#2C7D69", a4: "#2F4F8F" },
    sahara:    { name: "Sahara",      bg: "#1B120B", card: "#28190F", card2: "#382416", ink: "#FCEBD2", muted: "#C7A88A", a1: "#FF8A3D", a2: "#FFD166", a3: "#8CC084", a4: "#E76F51" },
    souk:      { name: "Neon Souk",   bg: "#0A0A10", card: "#14141D", card2: "#20202D", ink: "#F3F3F8", muted: "#9C9CB3", a1: "#FF3D81", a2: "#3DF5C3", a3: "#3DF5C3", a4: "#FFE14D" },
    zitoun:    { name: "Zitoun",      bg: "#11140F", card: "#1B2018", card2: "#262D21", ink: "#EEF1E5", muted: "#A6AE96", a1: "#B9D53A", a2: "#F2A007", a3: "#4FB3A6", a4: "#E07A5F" },
    nila:      { name: "Nila Indigo", bg: "#0F0F28", card: "#19193B", card2: "#25254F", ink: "#EEEEFF", muted: "#A4A4D0", a1: "#FFB000", a2: "#FF5E5B", a3: "#00C9A7", a4: "#8E7DFF" },
    papier:    { name: "Papier",      bg: "#F3F0E8", card: "#FFFFFF", card2: "#F1EEE6", ink: "#121212", muted: "#6B6862", a1: "#121212", a2: "#E8553A", a3: "#1F8F6A", a4: "#3D72B0" },
  };

  // [display, body, mono, display weight, tracking, text-transform]
  S.fonts = {
    tafsut:     { name: "Bricolage + DM Sans",        display: "Bricolage Grotesque", body: "DM Sans", mono: "JetBrains Mono", weight: 760, track: "-0.025em", local: true },
    unbounded:  { name: "Unbounded + Manrope",        display: "Unbounded", body: "Manrope", mono: "JetBrains Mono", weight: 700, track: "-0.03em", g: "Unbounded:wght@400..800&family=Manrope:wght@400..800" },
    syne:       { name: "Syne + Inter",               display: "Syne", body: "Inter", mono: "JetBrains Mono", weight: 800, track: "-0.02em", g: "Syne:wght@600..800&family=Inter:wght@400..800" },
    space:      { name: "Space Grotesk",              display: "Space Grotesk", body: "Space Grotesk", mono: "Space Mono", weight: 700, track: "-0.035em", g: "Space+Grotesk:wght@400..700&family=Space+Mono:wght@400;700" },
    fraunces:   { name: "Fraunces + Inter",           display: "Fraunces", body: "Inter", mono: "JetBrains Mono", weight: 700, track: "-0.02em", g: "Fraunces:opsz,wght@9..144,400..900&family=Inter:wght@400..800" },
    archivo:    { name: "Archivo Black + Archivo",    display: "Archivo Black", body: "Archivo", mono: "JetBrains Mono", weight: 400, track: "-0.02em", g: "Archivo+Black&family=Archivo:wght@400..800" },
    bebas:      { name: "Bebas Neue + Barlow",        display: "Bebas Neue", body: "Barlow", mono: "JetBrains Mono", weight: 400, track: "0.01em", g: "Bebas+Neue&family=Barlow:wght@400;600;700;800" },
    instrument: { name: "Instrument Serif + Sans",    display: "Instrument Serif", body: "Instrument Sans", mono: "JetBrains Mono", weight: 400, track: "-0.01em", g: "Instrument+Serif&family=Instrument+Sans:wght@400..700" },
    shoulders:  { name: "Big Shoulders + Plex",       display: "Big Shoulders Display", body: "IBM Plex Sans", mono: "IBM Plex Mono", weight: 800, track: "0em", upper: true, g: "Big+Shoulders+Display:wght@600..900&family=IBM+Plex+Sans:wght@400..700&family=IBM+Plex+Mono:wght@500;700" },
    rubik:      { name: "Rubik Mono One + Rubik",     display: "Rubik Mono One", body: "Rubik", mono: "JetBrains Mono", weight: 400, track: "-0.04em", g: "Rubik+Mono+One&family=Rubik:wght@400..800" },
    sora:       { name: "Sora",                       display: "Sora", body: "Sora", mono: "JetBrains Mono", weight: 700, track: "-0.04em", g: "Sora:wght@400..800" },
    anybody:    { name: "Anybody + Outfit",           display: "Anybody", body: "Outfit", mono: "JetBrains Mono", weight: 800, track: "-0.02em", g: "Anybody:wdth,wght@50..150,400..900&family=Outfit:wght@400..800" },
    darker:     { name: "Darker Grotesque + Work",    display: "Darker Grotesque", body: "Work Sans", mono: "JetBrains Mono", weight: 900, track: "-0.01em", g: "Darker+Grotesque:wght@500..900&family=Work+Sans:wght@400..700" },
    righteous:  { name: "Righteous + Nunito",         display: "Righteous", body: "Nunito", mono: "JetBrains Mono", weight: 400, track: "0em", g: "Righteous&family=Nunito:wght@400..900" },
  };

  S.cards = { flat: "Flat", lifted: "Lifted", outline: "Outline", edge: "Accent edge", motif: "Amazigh band", glass: "Glass" };
  S.bgs = { solid: "Solid", grain: "Grain", glow: "Glow + grain", grid: "Dot grid", motif: "Amazigh pattern" };

  S.defaultStyle = { palette: "tafsut", fonts: "tafsut", card: "motif", bg: "grain", radius: 28, motif: true, mark: "@yourname" };

  function lum(hex) {
    const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  }
  const onColor = (hex, p) => lum(hex) > .36 ? (lum(p.bg) < .2 ? p.bg : "#111111") : "#FFFFFF";
  const enc = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

  // Amazigh geometric band: diamonds + triangles, in the four accents (like Kabyle
  // pottery and enamel jewellery). Repeats horizontally.
  S.band = (p) => enc(`<svg xmlns='http://www.w3.org/2000/svg' width='96' height='24' viewBox='0 0 96 24'>
    <rect width='96' height='24' fill='${p.a1}'/>
    <path d='M0 24 L12 0 L24 24Z' fill='${p.a2}'/><path d='M24 24 L36 0 L48 24Z' fill='${p.ink}' opacity='.9'/>
    <path d='M48 24 L60 0 L72 24Z' fill='${p.a3}'/><path d='M72 24 L84 0 L96 24Z' fill='${p.ink}' opacity='.9'/>
    <path d='M12 12 L16 6 L20 12 L16 18Z M60 12 L64 6 L68 12 L64 18Z' fill='${p.card}'/>
  </svg>`);
  S.tile = (p) => enc(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120' fill='none' stroke='${p.ink}' stroke-width='3'>
    <path d='M60 8 L104 60 L60 112 L16 60Z'/><path d='M60 34 L82 60 L60 86 L38 60Z'/><path d='M0 0 L16 0 L8 12Z M120 0 L104 0 L112 12Z M0 120 L16 120 L8 108Z M120 120 L104 120 L112 108Z' fill='${p.ink}'/>
  </svg>`);
  // the yaz (ⵣ), drawn as paths so it never depends on a Tifinagh font
  S.yaz = (color) => `<svg viewBox='0 0 100 100' fill='none' stroke='${color}' stroke-width='11' stroke-linecap='round'><path d='M50 6 V94'/><path d='M18 10 Q50 58 82 10'/><path d='M18 90 Q50 42 82 90'/></svg>`;

  const loaded = new Set();
  S.loadFonts = function (key) {
    const f = S.fonts[key] || S.fonts.tafsut;
    if (f.g && !loaded.has(key)) {
      loaded.add(key);
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = `https://fonts.googleapis.com/css2?family=${f.g}&display=block`;
      document.head.appendChild(l);
    }
    return f;
  };

  S.apply = function (stage, style) {
    const st = Object.assign({}, S.defaultStyle, style || {});
    const p = S.palettes[st.palette] || S.palettes.tafsut;
    const f = S.loadFonts(st.fonts);
    const v = stage.style;
    for (const k of ["bg", "card", "card2", "ink", "muted", "a1", "a2", "a3", "a4"]) v.setProperty("--" + k, p[k]);
    v.setProperty("--on-a1", onColor(p.a1, p));
    v.setProperty("--on-a2", onColor(p.a2, p));
    v.setProperty("--radius", (st.radius ?? 28) + "px");
    v.setProperty("--font-display", `"${f.display}", "DM Sans", system-ui, sans-serif`);
    v.setProperty("--font-body", `"${f.body}", "DM Sans", system-ui, sans-serif`);
    v.setProperty("--font-mono", `"${f.mono}", "JetBrains Mono", ui-monospace, monospace`);
    v.setProperty("--display-weight", f.weight);
    v.setProperty("--display-tracking", f.track);
    v.setProperty("--display-case", f.upper ? "uppercase" : "none");
    v.setProperty("--band", S.band(p));
    v.setProperty("--motif-tile", S.tile(p));
    v.setProperty("--grain-opacity", lum(p.bg) > .5 ? ".22" : ".14");
    stage.className = stage.className.replace(/\b(card|bg)-\S+/g, "").trim() + ` card-${st.card} bg-${st.bg}`;
    return { style: st, palette: p, fonts: f };
  };
})();
