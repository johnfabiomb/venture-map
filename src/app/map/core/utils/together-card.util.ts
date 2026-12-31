// Paints the shareable "Our Malta" story picture (two Malta Mates and their shared places, 1080x1920 JPEG) for the passport page.
// Same drawing helpers and rules as passport-card.util.ts.
import { CHARCOAL, FONT, GOLD, H, SOFT, W, fit, heroFade, kicker, loadImage, ringedAvatar, stampRow, storyCanvas, text, toJpeg } from '@map/core/utils/story-canvas.util';

/** What the "Our Malta" picture shows: two explorers and the places they went to together. */
export interface TogetherCardData {
  a: { name: string; photo: string | null };
  b: { name: string; photo: string | null };
  count: number;
  /** Pictures of the places (same site or CORS), the first behind the top of the card. */
  places: string[];
  footer: string;
}

/**
 * Draws a 1080x1920 story picture of two Malta Mates and the places they explored together,
 * returned as a JPEG. Like the passport's, a picture that fails to load is replaced by initials
 * or left out, so the card is always made.
 */
export async function renderTogetherCard(d: TogetherCardData): Promise<Blob> {
  const { canvas, ctx } = await storyCanvas();
  const [hero, a, b, ...places] = await Promise.all([d.places[0] ?? null, d.a.photo, d.b.photo, ...d.places.slice(0, 6)].map(loadImage));

  ctx.fillStyle = CHARCOAL;
  ctx.fillRect(0, 0, W, H);
  if (hero) heroFade(ctx, hero);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  kicker(ctx, 'OUR MALTA');

  // The two faces side by side, the second overlapping the first like friends in a photo.
  const cy = 830, r = 112, apart = 104;
  ringedAvatar(ctx, a, d.a.name, W / 2 - apart, cy, r);
  ringedAvatar(ctx, b, d.b.name, W / 2 + apart, cy, r);

  const first = (n: string) => n.split(/\s+/)[0];
  const names = `${first(d.a.name)} & ${first(d.b.name)}`;
  text(ctx, fit(ctx, names, `800 66px ${FONT}`, W - 160), W / 2, 1040, `800 66px ${FONT}`, '#fff');
  text(ctx, 'Malta Mates', W / 2, 1098, `500 36px ${FONT}`, SOFT);

  text(ctx, String(d.count), W / 2, 1330, `900 230px ${FONT}`, '#fff');
  text(ctx, d.count === 1 ? 'place in Malta explored together' : 'places in Malta explored together', W / 2, 1400, `700 46px ${FONT}`, '#fff');
  text(ctx, 'Tag your mates, earn XP together', W / 2, 1462, `600 36px ${FONT}`, GOLD);

  stampRow(ctx, places, d.count, 1510);

  text(ctx, d.footer, W / 2, 1720, `600 36px ${FONT}`, SOFT);

  return toJpeg(canvas, 'together card');
}
