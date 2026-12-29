import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/utils/story-canvas.util.ts
var W = 1080;
var H = 1920;
var GOLD = "#F4A922";
var CHARCOAL = "#15171c";
var SOFT = "#cfc8bb";
var FONT = '"Roboto", "Helvetica Neue", Arial, sans-serif';
var SAFE_TOP = 260;
function storyCanvas() {
  return __async(this, null, function* () {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    yield document.fonts?.ready;
    return { canvas, ctx: canvas.getContext("2d") };
  });
}
function toJpeg(canvas, what) {
  return new Promise((resolve, reject) => canvas.toBlob((b) => b ? resolve(b) : reject(new Error(what)), "image/jpeg", 0.9));
}
function loadImage(src) {
  if (!src)
    return Promise.resolve(null);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
function drawCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / scale, sh = h / scale;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
}
function text(ctx, s, x, y, font, color, spacing = 0) {
  ctx.font = font;
  ctx.fillStyle = color;
  if ("letterSpacing" in ctx)
    ctx.letterSpacing = `${spacing}px`;
  ctx.fillText(s, x, y);
  if ("letterSpacing" in ctx)
    ctx.letterSpacing = "0px";
}
function fit(ctx, s, font, max) {
  ctx.font = font;
  if (ctx.measureText(s).width <= max)
    return s;
  let out = s;
  while (out.length > 1 && ctx.measureText(out + "\u2026").width > max)
    out = out.slice(0, -1);
  return out.trimEnd() + "\u2026";
}
function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "M";
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function wrap(ctx, s, font, max) {
  ctx.font = font;
  const lines = [];
  let line = "";
  for (const word of s.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) {
      lines.push(line);
      line = word;
    } else
      line = next;
  }
  if (line)
    lines.push(line);
  return lines;
}

export {
  W,
  H,
  GOLD,
  CHARCOAL,
  SOFT,
  FONT,
  SAFE_TOP,
  storyCanvas,
  toJpeg,
  loadImage,
  drawCover,
  text,
  fit,
  initials,
  roundRect,
  wrap
};
//# sourceMappingURL=chunk-BRGEEEDN.js.map
