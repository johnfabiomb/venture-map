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
function stampRow(ctx, images, total, y, size = 128, gap = 22) {
  const shown = images.filter((s) => !!s);
  const rowW = shown.length * size + Math.max(0, shown.length - 1) * gap;
  let x = (W - rowW) / 2;
  shown.forEach((img, i) => {
    const more = i === shown.length - 1 && total > shown.length ? total - shown.length + 1 : 0;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    ctx.clip();
    drawCover(ctx, img, x, y, size, size);
    if (more) {
      ctx.fillStyle = "rgba(21,23,28,0.62)";
      ctx.fillRect(x, y, size, size);
      text(ctx, `+${more}`, x + size / 2, y + size / 2 + 16, `800 44px ${FONT}`, "#fff");
    }
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(244,169,34,0.9)";
    ctx.stroke();
    x += size + gap;
  });
}
function heroFade(ctx, hero, bottom = 1150) {
  drawCover(ctx, hero, 0, 0, W, bottom);
  const fade = ctx.createLinearGradient(0, 380, 0, bottom);
  fade.addColorStop(0, "rgba(21,23,28,0.15)");
  fade.addColorStop(1, CHARCOAL);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, W, bottom);
  const top = ctx.createLinearGradient(0, 0, 0, SAFE_TOP + 200);
  top.addColorStop(0, "rgba(21,23,28,0.55)");
  top.addColorStop(1, "rgba(21,23,28,0)");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, W, SAFE_TOP + 200);
}
function ringedAvatar(ctx, img, name, cx, cy, r) {
  ctx.beginPath();
  ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
  ctx.fillStyle = GOLD;
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  if (img)
    drawCover(ctx, img, cx - r, cy - r, r * 2, r * 2);
  else {
    ctx.fillStyle = "#2a2d35";
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    text(ctx, initials(name), cx, cy + r * 0.27, `800 ${Math.round(r * 0.77)}px ${FONT}`, "#fff");
  }
  ctx.restore();
}
function kicker(ctx, label) {
  ctx.fillStyle = GOLD;
  roundRect(ctx, W / 2 - 40, SAFE_TOP + 20, 80, 8, 4);
  ctx.fill();
  text(ctx, label, W / 2, SAFE_TOP + 90, `700 38px ${FONT}`, GOLD, 8);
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
  roundRect,
  wrap,
  stampRow,
  heroFade,
  ringedAvatar,
  kicker
};
//# sourceMappingURL=chunk-AQTOWJPD.js.map
