import * as THREE from "three";
import { kab } from "../theme";

// Kabyle-style geometric motifs (rows of triangles, diamonds and zigzags, as
// on dresses, pottery and painted walls), drawn on a canvas and used as textures.

type Draw = (ctx: CanvasRenderingContext2D, size: number) => void;
const cache = new Map<string, THREE.CanvasTexture>();

function make(key: string, draw: Draw, repeat: [number, number] = [1, 1]) {
  const hit = cache.get(key);
  if (hit) return hit;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(...repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cache.set(key, tex);
  return tex;
}

function triangles(ctx: CanvasRenderingContext2D, y: number, h: number, w: number, size: number, color: string, down = false) {
  ctx.fillStyle = color;
  for (let x = 0; x < size; x += w) {
    ctx.beginPath();
    if (down) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w / 2, y + h);
    } else {
      ctx.moveTo(x, y + h);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w / 2, y);
    }
    ctx.fill();
  }
}

function diamonds(ctx: CanvasRenderingContext2D, y: number, h: number, size: number, fill: string, dot: string) {
  const w = h;
  for (let x = 0; x < size; x += w) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w, y + h / 2);
    ctx.lineTo(x + w / 2, y + h);
    ctx.lineTo(x, y + h / 2);
    ctx.fill();
    ctx.fillStyle = dot;
    ctx.fillRect(x + w / 2 - h / 10, y + h / 2 - h / 10, h / 5, h / 5);
  }
}

function zigzag(ctx: CanvasRenderingContext2D, y: number, h: number, w: number, size: number, color: string, line: number) {
  ctx.strokeStyle = color;
  ctx.lineWidth = line;
  ctx.beginPath();
  ctx.moveTo(0, y + h);
  for (let x = 0; x <= size; x += w) {
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x + w, y + h);
  }
  ctx.stroke();
}

/** Bands of a Kabyle dress (taqendurt): a base colour with ornate stripes. */
export const dressTexture = (base: string, a: string, b: string) =>
  make(`dress-${base}-${a}-${b}`, (ctx, s) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    for (const y0 of [40, 300]) {
      ctx.fillStyle = a;
      ctx.fillRect(0, y0, s, 12);
      triangles(ctx, y0 + 12, 26, 32, s, b, true);
      zigzag(ctx, y0 + 46, 18, 32, s, a, 6);
      diamonds(ctx, y0 + 72, 32, s, b, a);
      ctx.fillStyle = a;
      ctx.fillRect(0, y0 + 112, s, 10);
    }
  }, [3, 1]);

/** Striped fouta wrapped around the waist. */
export const foutaTexture = () =>
  make("fouta", (ctx, s) => {
    const colors = [kab.red, kab.black, kab.yellow, kab.red, kab.red, kab.green, kab.black, kab.red];
    const h = s / colors.length;
    colors.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(0, i * h, s, h);
    });
  }, [1, 2]);

/** Headscarf (amendil): small coloured motifs on black. */
export const scarfTexture = () =>
  make("scarf", (ctx, s) => {
    ctx.fillStyle = kab.black;
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 64) diamonds(ctx, y + 16, 32, s, y % 128 ? kab.red : kab.yellow, kab.green);
  }, [3, 2]);

/** Painted wall of a traditional house: whitewash with a motif frieze. */
export const wallTexture = () =>
  make("wall", (ctx, s) => {
    ctx.fillStyle = "#efe3cc";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#b8743f";
    ctx.fillRect(0, s * 0.78, s, s * 0.22);
    triangles(ctx, s * 0.7, 30, 40, s, kab.red);
    triangles(ctx, s * 0.62, 30, 40, s, kab.black, true);
    zigzag(ctx, s * 0.55, 20, 40, s, kab.green, 5);
    diamonds(ctx, s * 0.08, 36, s, kab.clay, kab.black);
  }, [4, 1]);

/** Woven rug (azerbi). */
export const rugTexture = () =>
  make("rug", (ctx, s) => {
    ctx.fillStyle = kab.red;
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 128) {
      triangles(ctx, y, 32, 32, s, kab.black);
      diamonds(ctx, y + 40, 48, s, kab.yellow, kab.black);
      triangles(ctx, y + 96, 32, 32, s, kab.black, true);
    }
  }, [2, 2]);

/** Painted pottery band. */
export const potteryTexture = () =>
  make("pottery", (ctx, s) => {
    ctx.fillStyle = "#e9d3ad";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = kab.black;
    ctx.fillRect(0, s * 0.3, s, 8);
    triangles(ctx, s * 0.3 + 8, 40, 40, s, kab.black, true);
    diamonds(ctx, s * 0.48, 40, s, "#a2391e", kab.black);
    ctx.fillRect(0, s * 0.62, s, 8);
  }, [3, 1]);

/** Clay roof tiles (aqermud). */
export const roofTexture = () =>
  make("roof", (ctx, s) => {
    ctx.fillStyle = "#a9472a";
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 32) {
      const g = ctx.createLinearGradient(x, 0, x + 32, 0);
      g.addColorStop(0, "#7d2e19");
      g.addColorStop(0.5, "#c8613a");
      g.addColorStop(1, "#7d2e19");
      ctx.fillStyle = g;
      ctx.fillRect(x + 2, 0, 28, s);
    }
    for (let y = 0; y < s; y += 48) {
      ctx.fillStyle = "rgba(60,20,10,0.35)";
      ctx.fillRect(0, y, s, 4);
    }
  }, [4, 2]);
