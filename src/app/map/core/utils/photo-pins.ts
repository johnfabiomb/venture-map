// Round photo pins on the OpenLayers map with collision avoidance (see the class comment). Created by map.component for a place's
// neighbours and for explorer spots; the item type is generic. It adds two layers to the map and has no dispose method: the map owns them
// for its whole life. Reads obstacle layers' features on every layout; draws canvases (80 px) cached per item and state.
import OlMap from 'ol/Map';
import Feature, { FeatureLike } from 'ol/Feature';
import { LineString, Point } from 'ol/geom';
import { Fill, Icon, Stroke, Style, Text } from 'ol/style';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { fromLonLat } from 'ol/proj';

/** Drawn at twice its largest size, so the photo stays sharp on a phone screen. */
const CANVAS = 80;
const RING = 4;
const GOLD = '#F4A922';
/** Clear space kept around a pin, in screen pixels. */
const GAP_PX = 4;
/** Names longer than this are cut short on the map (the card or page shows them whole). */
const MAX_NAME = 24;

/** How one pin looks: its ring, and whether it is still waiting for approval (dashed, with a clock). */
export interface PinLook {
  ring: string;
  waiting?: boolean;
}

export interface PhotoPinsOptions<T> {
  /** The feature `type` the map's click handler routes on; the item itself is under `item`. */
  type: string;
  zIndex: number;
  key(item: T): string;
  lonLat(item: T): [number, number];
  name(item: T): string;
  /** The item's photo once it is decoded; a grey disc until then. */
  image(item: T): HTMLImageElement | undefined;
  look?(item: T): PinLook;
  /** The layers whose pins, labels and lines these pins must stay clear of. */
  obstacles(): VectorLayer<VectorSource>[];
}

interface Box { x1: number; y1: number; x2: number; y2: number; }
type Pixel = number[];

/**
 * Small round photo pins that never cover what matters on the map: they stay clear of the
 * obstacle layers (a route and its labels, the place pins) and of each other, checked in
 * screen pixels after every move since what overlaps depends on the zoom. Items earlier in
 * the list win a clash, so the caller orders them by importance. The highlighted pin always
 * shows, bigger, with a gold ring and its name; other names show only when asked for.
 *
 * Used for a place's neighbours on its page, and for the spots explorers add to the map.
 */
export class PhotoPins<T> {
  private readonly source = new VectorSource();
  private readonly pinLayer: VectorLayer<VectorSource>;
  private readonly nameLayer: VectorLayer<VectorSource>;
  private readonly canvases = new Map<string, HTMLCanvasElement>();
  private highlight: string | null = null;
  private named = false;

  constructor(private readonly map: OlMap, private readonly opts: PhotoPinsOptions<T>) {
    this.pinLayer = new VectorLayer({ source: this.source, style: f => this.pinStyle(f), zIndex: opts.zIndex });
    // Names on their own decluttered layer, so two names never print over each other.
    this.nameLayer = new VectorLayer({ source: this.source, style: f => this.nameStyle(f), zIndex: opts.zIndex + 1, declutter: true });
    map.addLayer(this.pinLayer);
    map.addLayer(this.nameLayer);
  }

  /** In order of importance: when two would overlap, the earlier one is kept. */
  setItems(items: readonly T[]): void {
    this.source.clear();
    this.source.addFeatures(items.map(item => new Feature({
      geometry: new Point(fromLonLat(this.opts.lonLat(item))),
      type: this.opts.type,
      item,
    })));
    this.layout();
  }

  /** The item being looked at: always shown, bigger, with a gold ring and its name. */
  setHighlight(key: string | null): void {
    this.highlight = key;
    this.layout();
  }

  setNamed(named: boolean): void {
    this.named = named;
    this.source.changed();
  }

  setVisible(visible: boolean): void {
    if (this.pinLayer.getVisible() === visible) return;
    this.pinLayer.setVisible(visible);
    this.nameLayer.setVisible(visible);
    if (visible) this.layout();
  }

  /** A photo finished loading: draw it. */
  refresh(): void {
    this.source.changed();
  }

  /** Decides which pins fit at the current view. Run after every move and whenever an obstacle changes. */
  layout(): void {
    const features = this.source.getFeatures();
    // Before the map's first frame there are no pixels to measure; the first moveend runs it again.
    if (!features.length || !this.pinLayer.getVisible() || !this.map.getPixelFromCoordinate([0, 0])) return;
    const px = (c: number[]): Pixel => this.map.getPixelFromCoordinate(c);
    const resolution = this.map.getView().getResolution() ?? 1;
    const r = this.size() / 2 + GAP_PX;

    const boxes: Box[] = [];
    const segments: [Pixel, Pixel][] = [];
    for (const layer of this.opts.obstacles()) {
      if (!layer.getVisible()) continue;
      const layerStyle = layer.getStyleFunction();
      for (const f of layer.getSource()?.getFeatures() ?? []) {
        const g = f.getGeometry();
        if (g instanceof LineString) {
          const pts = g.getCoordinates().map(px);
          for (let i = 1; i < pts.length; i++) segments.push([pts[i - 1], pts[i]]);
        } else if (g instanceof Point) {
          const style = f.getStyleFunction()?.(f, resolution) ?? layerStyle?.(f, resolution);
          const box = footprint(style, px(g.getCoordinates()));
          if (box) boxes.push(box);
        }
      }
    }

    // The highlighted pin is placed first and never hidden; the rest keep clear of it.
    const ordered = [...features].sort((a, b) => Number(this.isOn(b)) - Number(this.isOn(a)));
    const kept: { p: Pixel; r: number }[] = [];
    for (const f of ordered) {
      const p = px((f.getGeometry() as Point).getCoordinates());
      const on = this.isOn(f);
      const own = on ? r * 1.3 : r;
      const blocked = !on && (
        boxes.some(b => circleHitsBox(p, own, b))
        || segments.some(([a, b]) => distanceToSegment(p, a, b) < own)
        || kept.some(k => Math.hypot(p[0] - k.p[0], p[1] - k.p[1]) < own + k.r));
      f.set('hidden', blocked, true);
      if (!blocked) kept.push({ p, r: own });
    }
    this.source.changed();
  }

  private isOn(feature: FeatureLike): boolean {
    return this.highlight !== null && this.opts.key(feature.get('item') as T) === this.highlight;
  }

  /** Pin diameter in screen pixels: smaller as the map zooms out, so the places stay the heroes. */
  private size(): number {
    const zoom = this.map.getView().getZoom() ?? 13;
    return zoom >= 13.5 ? 36 : zoom >= 12 ? 30 : 24;
  }

  private pinStyle(feature: FeatureLike): Style | undefined {
    if (feature.get('hidden')) return undefined;
    const item = feature.get('item') as T;
    const on = this.isOn(feature);
    const look = this.opts.look?.(item) ?? { ring: '#fff' };
    const img = this.opts.image(item);
    const key = `${this.opts.key(item)}|${on}|${look.ring}|${!!look.waiting}`;
    let canvas = img ? this.canvases.get(key) : undefined;
    if (!canvas) {
      canvas = drawPin(img, on ? GOLD : look.ring, !!look.waiting);
      if (img) this.canvases.set(key, canvas); // never keep the grey placeholder
    }
    return new Style({
      image: new Icon({ img: canvas, size: [CANVAS, CANVAS], scale: this.size() * (on ? 1.3 : 1) / CANVAS }),
      zIndex: on ? 2 : 1,
    });
  }

  private nameStyle(feature: FeatureLike): Style | undefined {
    if (feature.get('hidden')) return undefined;
    const on = this.isOn(feature);
    if (!this.named && !on) return undefined;
    const full = this.opts.name(feature.get('item') as T);
    const name = full.length > MAX_NAME ? `${full.slice(0, MAX_NAME - 1).trimEnd()}…` : full;
    return new Style({
      text: new Text({
        text: name,
        font: '600 11px Roboto, sans-serif',
        fill: new Fill({ color: '#1f2937' }),
        stroke: new Stroke({ color: '#fff', width: 3 }),
        offsetY: this.size() * (on ? 1.3 : 1) / 2 + 9,
        textAlign: 'center',
        textBaseline: 'middle',
      }),
      zIndex: on ? 2 : 1,
    });
  }
}

/** A round photo with a ring; grey until the photo is ready. Waiting: a dashed ring and a small clock. */
function drawPin(img: HTMLImageElement | undefined, ring: string, waiting: boolean): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = CANVAS;
  const ctx = canvas.getContext('2d')!;
  const c = CANVAS / 2;
  const r = c - RING - 4; // room for the ring and the shadow

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.3)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  ctx.arc(c, c, r + RING / 2, 0, Math.PI * 2);
  ctx.fillStyle = waiting ? '#fff' : ring;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, r, 0, Math.PI * 2);
  ctx.clip();
  if (img) {
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    ctx.globalAlpha = waiting ? 0.75 : 1;
    ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, c - r, c - r, r * 2, r * 2);
  } else {
    ctx.fillStyle = '#d1d5db';
    ctx.fillRect(0, 0, CANVAS, CANVAS);
  }
  ctx.restore();

  ctx.beginPath();
  ctx.arc(c, c, r + RING / 2, 0, Math.PI * 2);
  ctx.strokeStyle = ring;
  ctx.lineWidth = RING;
  if (waiting) ctx.setLineDash([7, 5]);
  ctx.stroke();
  ctx.setLineDash([]);

  if (waiting) drawClock(ctx, CANVAS - 17, CANVAS - 17, 12);
  return canvas;
}

/** The small "waiting" badge: a white disc with a clock face, bottom right. */
function drawClock(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#6b7280';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x, y, r - 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y - (r - 7));
  ctx.lineTo(x, y);
  ctx.lineTo(x + (r - 8), y);
  ctx.stroke();
}

/**
 * The screen box a point feature's icon or label covers, read from its own style, so a pin of
 * any size (a place's photo pin, a route's start pin, a path dot, a name) is measured the same way.
 */
function footprint(raw: Style | Style[] | void, [x, y]: Pixel): Box | null {
  const style = Array.isArray(raw) ? raw[0] : raw;
  if (!style) return null;

  const image = style.getImage();
  const size = image?.getSize();
  if (image && size) {
    const s = image.getScale();
    const [sx, sy] = Array.isArray(s) ? s : [s, s];
    const [ax, ay] = image.getAnchor() ?? [size[0] / 2, size[1] / 2];
    return { x1: x - ax * sx, y1: y - ay * sy, x2: x + (size[0] - ax) * sx, y2: y + (size[1] - ay) * sy };
  }

  const text = style.getText();
  const label = text?.getText();
  if (text && typeof label === 'string' && label) {
    const cy = y + (text.getOffsetY() ?? 0);
    const half = label.length * 3.4 + 6; // ~6.8 px a character at 11 px bold
    return { x1: x - half, y1: cy - 9, x2: x + half, y2: cy + 9 };
  }
  return null;
}

function circleHitsBox([cx, cy]: Pixel, r: number, b: Box): boolean {
  const nx = Math.max(b.x1, Math.min(cx, b.x2));
  const ny = Math.max(b.y1, Math.min(cy, b.y2));
  return Math.hypot(cx - nx, cy - ny) < r;
}

function distanceToSegment([px, py]: Pixel, [ax, ay]: Pixel, [bx, by]: Pixel): number {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
