import { CHARCOAL, FONT, GOLD, H, SAFE_TOP, SOFT, W, drawCover, fit, initials, loadImage, roundRect, storyCanvas, text, toJpeg } from '@map/core/utils/story-canvas.util';

/** What the passport picture shows. */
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

/**
 * Draws a 1080x1920 story picture of an explorer's Malta Passport and returns it as a JPEG.
 * A picture that fails to load (or refuses canvas use) is replaced by initials or left out,
 * so the card is always made.
 */
export async function renderPassportCard(d: PassportCardData): Promise<Blob> {
  const { canvas, ctx } = await storyCanvas();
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

  return toJpeg(canvas, 'passport card');
}
