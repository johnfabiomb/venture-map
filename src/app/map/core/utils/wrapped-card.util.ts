// Paints the Wrapped story picture (1080x1920 JPEG): the top opened places, the explorer type and the "more of Malta than N%" line.
// Falls back to /assets/images/places/fomm.webp as the hero when nothing was opened. Used by the Wrapped page.
import { CHARCOAL, FONT, GOLD, H, SAFE_TOP, SOFT, W, drawCover, fit, loadImage, roundRect, storyCanvas, text, toJpeg, wrap } from '@map/core/utils/story-canvas.util';

/** What the Wrapped story picture shows. */
export interface WrappedCardData {
  year: number;
  firstName: string;
  places: number;
  typeName: string;
  typeLine: string;
  /** "More of Malta than 81% of explorers", or null to leave it out. */
  beatLine: string | null;
  /** The most opened places: picture and name, up to three. */
  top: { img: string; title: string }[];
  footer: string;
}

/**
 * Draws the 1080x1920 story picture of an explorer's year on the Malta Map and returns it as
 * a JPEG. A picture that fails to load is left out, so the card is always made.
 */
export async function renderWrappedCard(d: WrappedCardData): Promise<Blob> {
  const { canvas, ctx } = await storyCanvas();
  const [hero, ...tops] = await Promise.all([d.top[0]?.img ?? '/assets/images/places/fomm.webp', ...d.top.slice(0, 3).map(t => t.img)].map(loadImage));

  ctx.fillStyle = CHARCOAL;
  ctx.fillRect(0, 0, W, H);
  if (hero) {
    drawCover(ctx, hero, 0, 0, W, 1000);
    const fade = ctx.createLinearGradient(0, 300, 0, 1000);
    fade.addColorStop(0, 'rgba(21,23,28,0.25)');
    fade.addColorStop(1, CHARCOAL);
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, W, 1000);
    const top = ctx.createLinearGradient(0, 0, 0, SAFE_TOP + 260);
    top.addColorStop(0, 'rgba(21,23,28,0.6)');
    top.addColorStop(1, 'rgba(21,23,28,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, W, SAFE_TOP + 260);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = GOLD;
  roundRect(ctx, W / 2 - 40, SAFE_TOP + 20, 80, 8, 4);
  ctx.fill();
  text(ctx, `MY MALTA ${d.year}`, W / 2, SAFE_TOP + 90, `700 38px ${FONT}`, GOLD, 8);
  text(ctx, fit(ctx, `${d.firstName}'s year on the Malta Map`, `500 36px ${FONT}`, W - 160), W / 2, SAFE_TOP + 145, `500 36px ${FONT}`, '#fff');

  if (d.places === 0) {
    // Nothing opened yet: the picture asks the question instead of showing a zero.
    text(ctx, 'How much of Malta', W / 2, 900, `900 84px ${FONT}`, '#fff');
    text(ctx, `will you explore in ${d.year + 1}?`, W / 2, 994, `900 84px ${FONT}`, '#fff');
    text(ctx, 'Starting my Malta Passport', W / 2, 1070, `600 40px ${FONT}`, GOLD);
  } else {
    text(ctx, String(d.places), W / 2, 830, `900 230px ${FONT}`, '#fff');
    text(ctx, d.places === 1 ? 'place discovered on the map' : 'places discovered on the map', W / 2, 900, `700 46px ${FONT}`, '#fff');

    text(ctx, "I'm a", W / 2, 1000, `500 40px ${FONT}`, SOFT);
    text(ctx, fit(ctx, d.typeName, `900 84px ${FONT}`, W - 120), W / 2, 1088, `900 84px ${FONT}`, GOLD);
    wrap(ctx, d.typeLine, `500 36px ${FONT}`, W - 220).slice(0, 2)
      .forEach((line, i) => text(ctx, line, W / 2, 1146 + i * 48, `500 36px ${FONT}`, SOFT));
    if (d.beatLine) text(ctx, fit(ctx, d.beatLine, `700 40px ${FONT}`, W - 140), W / 2, 1272, `700 40px ${FONT}`, '#fff');

    // The most opened places, round, with their names.
    const shown = d.top.slice(0, 3).map((t, i) => ({ ...t, img: tops[i] })).filter(t => !!t.img);
    const size = 200, gap = 60;
    const rowW = shown.length * size + Math.max(0, shown.length - 1) * gap;
    let x = (W - rowW) / 2;
    const sy = 1372;
    if (shown.length) text(ctx, shown.length === 1 ? 'MY TOP PLACE' : `MY TOP ${shown.length}`, W / 2, sy - 10, `700 28px ${FONT}`, GOLD, 6);
    shown.forEach(t => {
      ctx.save();
      ctx.beginPath(); ctx.arc(x + size / 2, sy + 20 + size / 2, size / 2, 0, Math.PI * 2); ctx.clip();
      drawCover(ctx, t.img!, x, sy + 20, size, size);
      ctx.restore();
      ctx.beginPath(); ctx.arc(x + size / 2, sy + 20 + size / 2, size / 2 - 2, 0, Math.PI * 2);
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(244,169,34,0.9)'; ctx.stroke();
      text(ctx, fit(ctx, t.title, `600 30px ${FONT}`, size + gap - 10), x + size / 2, sy + size + 66, `600 30px ${FONT}`, '#fff');
      x += size + gap;
    });
  }

  text(ctx, d.footer, W / 2, 1740, `600 36px ${FONT}`, SOFT);

  return toJpeg(canvas, 'wrapped card');
}
