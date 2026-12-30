/**
 * Drawing helpers shared by the story pictures (Malta Passport, Your Malta Wrapped): a 1080x1920
 * canvas in the map's charcoal and gold. Image addresses must allow canvas use (same site, or CORS).
 */
export const W = 1080, H = 1920;
export const GOLD = '#F4A922', CHARCOAL = '#15171c', SOFT = '#cfc8bb';
export const FONT = '"Roboto", "Helvetica Neue", Arial, sans-serif';
// Instagram covers roughly the top and bottom 250px of a story with its own buttons.
export const SAFE_TOP = 260;

/** A fresh story canvas, once the page fonts are ready so the text is drawn in them. */
export async function storyCanvas(): Promise<{ canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D }> {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  await document.fonts?.ready;
  return { canvas, ctx: canvas.getContext('2d')! };
}

export function toJpeg(canvas: HTMLCanvasElement, what: string): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => b ? resolve(b) : reject(new Error(what)), 'image/jpeg', 0.9));
}

export function loadImage(src: string | null): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number): void {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / scale, sh = h / scale;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
}

export function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, spacing = 0): void {
  ctx.font = font;
  ctx.fillStyle = color;
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${spacing}px`;
  ctx.fillText(s, x, y);
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
}

/** Shortens a long name with an ellipsis so it never runs off the card. */
export function fit(ctx: CanvasRenderingContext2D, s: string, font: string, max: number): string {
  ctx.font = font;
  if (ctx.measureText(s).width <= max) return s;
  let out = s;
  while (out.length > 1 && ctx.measureText(out + '…').width > max) out = out.slice(0, -1);
  return out.trimEnd() + '…';
}

export function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join('') || 'M';
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Splits a sentence into lines that fit the width, for short captions under a headline. */
export function wrap(ctx: CanvasRenderingContext2D, s: string, font: string, max: number): string[] {
  ctx.font = font;
  const lines: string[] = [];
  let line = '';
  for (const word of s.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > max) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * A centred row of round place pictures with gold rings; when there are more places than
 * pictures, the last one counts the rest ("+4").
 */
export function stampRow(ctx: CanvasRenderingContext2D, images: (HTMLImageElement | null)[], total: number, y: number, size = 128, gap = 22): void {
  const shown = images.filter((s): s is HTMLImageElement => !!s);
  const rowW = shown.length * size + Math.max(0, shown.length - 1) * gap;
  let x = (W - rowW) / 2;
  shown.forEach((img, i) => {
    const more = i === shown.length - 1 && total > shown.length ? total - shown.length + 1 : 0;
    ctx.save();
    ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2); ctx.clip();
    drawCover(ctx, img, x, y, size, size);
    if (more) {
      ctx.fillStyle = 'rgba(21,23,28,0.62)'; ctx.fillRect(x, y, size, size);
      text(ctx, `+${more}`, x + size / 2, y + size / 2 + 16, `800 44px ${FONT}`, '#fff');
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(244,169,34,0.9)'; ctx.stroke();
    x += size + gap;
  });
}

/** A photo behind the top of the card, fading into the charcoal so the text below reads. */
export function heroFade(ctx: CanvasRenderingContext2D, hero: HTMLImageElement, bottom = 1150): void {
  drawCover(ctx, hero, 0, 0, W, bottom);
  const fade = ctx.createLinearGradient(0, 380, 0, bottom);
  fade.addColorStop(0, 'rgba(21,23,28,0.15)');
  fade.addColorStop(1, CHARCOAL);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, W, bottom);
  const top = ctx.createLinearGradient(0, 0, 0, SAFE_TOP + 200);
  top.addColorStop(0, 'rgba(21,23,28,0.55)');
  top.addColorStop(1, 'rgba(21,23,28,0)');
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, W, SAFE_TOP + 200);
}

/** A round face with a gold ring, or initials on grey when the photo is unavailable. */
export function ringedAvatar(ctx: CanvasRenderingContext2D, img: HTMLImageElement | null, name: string, cx: number, cy: number, r: number): void {
  ctx.beginPath(); ctx.arc(cx, cy, r + 10, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
  if (img) drawCover(ctx, img, cx - r, cy - r, r * 2, r * 2);
  else {
    ctx.fillStyle = '#2a2d35'; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    text(ctx, initials(name), cx, cy + r * 0.27, `800 ${Math.round(r * 0.77)}px ${FONT}`, '#fff');
  }
  ctx.restore();
}

/** The gold bar and spaced capitals at the top of every story picture. */
export function kicker(ctx: CanvasRenderingContext2D, label: string): void {
  ctx.fillStyle = GOLD;
  roundRect(ctx, W / 2 - 40, SAFE_TOP + 20, 80, 8, 4);
  ctx.fill();
  text(ctx, label, W / 2, SAFE_TOP + 90, `700 38px ${FONT}`, GOLD, 8);
}
