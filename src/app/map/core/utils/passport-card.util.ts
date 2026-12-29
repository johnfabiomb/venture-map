/** What the passport picture shows. Image addresses must allow canvas use (same site, or CORS). */
export interface PassportCardData {
  name: string;
  photo: string | null;
  levelLine: string;
  visited: number;
  thirtyDone: number;
  stamps: string[];
  hero: string | null;
  footer: string;
}

const W = 1080, H = 1920;
const GOLD = '#F4A922', CHARCOAL = '#15171c', SOFT = '#cfc8bb';
const FONT = '"Roboto", "Helvetica Neue", Arial, sans-serif';
// Instagram covers roughly the top and bottom 250px of a story with its own buttons.
const SAFE_TOP = 260;

/**
 * Draws a 1080x1920 story picture of an explorer's Malta Passport and returns it as a JPEG.
 * A picture that fails to load (or refuses canvas use) is replaced by initials or left out,
 * so the card is always made.
 */
export async function renderPassportCard(d: PassportCardData): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  await document.fonts?.ready;
  const [hero, avatar, ...stamps] = await Promise.all([d.hero, d.photo, ...d.stamps.slice(0, 6)].map(loadImage));

  ctx.fillStyle = CHARCOAL;
  ctx.fillRect(0, 0, W, H);
  if (hero) {
    drawCover(ctx, hero, 0, 0, W, 1150);
    const fade = ctx.createLinearGradient(0, 380, 0, 1150);
    fade.addColorStop(0, 'rgba(21,23,28,0.15)');
    fade.addColorStop(1, CHARCOAL);
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, W, 1150);
    const top = ctx.createLinearGradient(0, 0, 0, SAFE_TOP + 200);
    top.addColorStop(0, 'rgba(21,23,28,0.55)');
    top.addColorStop(1, 'rgba(21,23,28,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, W, SAFE_TOP + 200);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = GOLD;
  roundRect(ctx, W / 2 - 40, SAFE_TOP + 20, 80, 8, 4);
  ctx.fill();
  text(ctx, 'MALTA PASSPORT', W / 2, SAFE_TOP + 90, `700 38px ${FONT}`, GOLD, 8);

  // Avatar with a gold ring, or initials when the photo is unavailable.
  const cy = 830, r = 112;
  ctx.beginPath(); ctx.arc(W / 2, cy, r + 10, 0, Math.PI * 2); ctx.fillStyle = GOLD; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.arc(W / 2, cy, r, 0, Math.PI * 2); ctx.clip();
  if (avatar) drawCover(ctx, avatar, W / 2 - r, cy - r, r * 2, r * 2);
  else {
    ctx.fillStyle = '#2a2d35'; ctx.fillRect(W / 2 - r, cy - r, r * 2, r * 2);
    text(ctx, initials(d.name), W / 2, cy + 30, `800 86px ${FONT}`, '#fff');
  }
  ctx.restore();

  text(ctx, fit(ctx, d.name, `800 66px ${FONT}`, W - 160), W / 2, 1040, `800 66px ${FONT}`, '#fff');
  text(ctx, d.levelLine, W / 2, 1098, `500 36px ${FONT}`, SOFT);

  if (d.visited === 0) {
    // A zero is nothing to post: someone just starting shares the question instead.
    text(ctx, 'How much of Malta', W / 2, 1262, `900 84px ${FONT}`, '#fff');
    text(ctx, 'have you explored?', W / 2, 1356, `900 84px ${FONT}`, '#fff');
    text(ctx, 'Starting my Malta Passport', W / 2, 1430, `600 40px ${FONT}`, GOLD);
  } else {
    text(ctx, String(d.visited), W / 2, 1330, `900 230px ${FONT}`, '#fff');
    text(ctx, d.visited === 1 ? 'place explored in Malta' : 'places explored in Malta', W / 2, 1400, `700 46px ${FONT}`, '#fff');
  }
  if (d.thirtyDone > 0) {
    text(ctx, `${d.thirtyDone} of the 30 places to visit in Malta 2026`, W / 2, 1462, `600 36px ${FONT}`, GOLD);
  }

  // A row of stamps: the places, round, the last one counting the rest.
  const shown = stamps.filter((s): s is HTMLImageElement => !!s);
  const size = 128, gap = 22;
  const rowW = shown.length * size + Math.max(0, shown.length - 1) * gap;
  let x = (W - rowW) / 2;
  const sy = 1510;
  shown.forEach((img, i) => {
    const more = i === shown.length - 1 && d.visited > shown.length ? d.visited - shown.length + 1 : 0;
    ctx.save();
    ctx.beginPath(); ctx.arc(x + size / 2, sy + size / 2, size / 2, 0, Math.PI * 2); ctx.clip();
    drawCover(ctx, img, x, sy, size, size);
    if (more) {
      ctx.fillStyle = 'rgba(21,23,28,0.62)'; ctx.fillRect(x, sy, size, size);
      text(ctx, `+${more}`, x + size / 2, sy + size / 2 + 16, `800 44px ${FONT}`, '#fff');
    }
    ctx.restore();
    ctx.beginPath(); ctx.arc(x + size / 2, sy + size / 2, size / 2 - 2, 0, Math.PI * 2);
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(244,169,34,0.9)'; ctx.stroke();
    x += size + gap;
  });

  text(ctx, d.footer, W / 2, 1720, `600 36px ${FONT}`, SOFT);

  return new Promise((resolve, reject) =>
    canvas.toBlob(b => b ? resolve(b) : reject(new Error('passport card')), 'image/jpeg', 0.9));
}

function loadImage(src: string | null): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number): void {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / scale, sh = h / scale;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
}

function text(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, font: string, color: string, spacing = 0): void {
  ctx.font = font;
  ctx.fillStyle = color;
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${spacing}px`;
  ctx.fillText(s, x, y);
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0px';
}

/** Shortens a long name with an ellipsis so it never runs off the card. */
function fit(ctx: CanvasRenderingContext2D, s: string, font: string, max: number): string {
  ctx.font = font;
  if (ctx.measureText(s).width <= max) return s;
  let out = s;
  while (out.length > 1 && ctx.measureText(out + '…').width > max) out = out.slice(0, -1);
  return out.trimEnd() + '…';
}

function initials(name: string): string {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join('') || 'M';
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
