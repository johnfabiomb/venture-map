// Paints the shareable Malta Passport story picture (1080x1920 JPEG) on a canvas for the passport page. Uses story-canvas.util.ts.
// Reads only what the caller passes in; images must be same-site or CORS-enabled so the canvas can be exported.
import { CHARCOAL, FONT, GOLD, H, SOFT, W, fit, heroFade, kicker, loadImage, ringedAvatar, stampRow, storyCanvas, text, toJpeg } from '@map/core/utils/story-canvas.util';

/** What the passport picture shows. */
export interface PassportCardData {
  name: string;
  photo: string | null;
  levelLine: string;
  visited: number;
  thirtyDone: number;
  /** The year of the 30 Places list thirtyDone counts. */
  thirtyYear: number;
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
  if (hero) heroFade(ctx, hero);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  kicker(ctx, 'MALTA PASSPORT');
  ringedAvatar(ctx, avatar, d.name, W / 2, 830, 112);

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
    text(ctx, `${d.thirtyDone} of the 30 places to visit in Malta ${d.thirtyYear}`, W / 2, 1462, `600 36px ${FONT}`, GOLD);
  }

  // A row of stamps: the places, round, the last one counting the rest.
  stampRow(ctx, stamps, d.visited, 1510);

  text(ctx, d.footer, W / 2, 1720, `600 36px ${FONT}`, SOFT);

  return toJpeg(canvas, 'passport card');
}
