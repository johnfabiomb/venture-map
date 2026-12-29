import {
  PHOTO_MESSAGES,
  PhotoStoreService,
  UserDataService
} from "./chunk-PVCYQZ5X.js";
import {
  CommunityError
} from "./chunk-QIRWT66Y.js";
import {
  AuthService,
  supabase
} from "./chunk-KTIVIXCK.js";
import {
  AnalyticsService
} from "./chunk-YJWDBXXE.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-DSIKVVGE.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/services/community.service.ts
var PHOTO_EDGE = 2048;
var THUMB_EDGE = 640;
var PHOTO_QUALITY = 85;
var PHOTO_QUALITY_BUSY = 80;
var PHOTO_CEILING = 700 * 1024;
var THUMB_QUALITY = 75;
var MAX_ORIGINAL_BYTES = 50 * 1024 * 1024;
var RATINGS_TTL = 10 * 60 * 1e3;
var MESSAGES = __spreadProps(__spreadValues({}, PHOTO_MESSAGES), {
  unknown_place: "Posting about this place opens soon.",
  invalid_rating: "Pick from 1 to 5 stars.",
  not_uploaded: "The photo did not finish uploading. Try again.",
  own_post: "You can't like your own post.",
  not_found: "That post is gone.",
  unsupported: "This photo format can't be read here. Try a JPG or PNG.",
  already_approved: "That photo is already approved. Remove it instead.",
  not_approved: "Approve the photo before adding it to the gallery.",
  hidden: "A hidden photo cannot go in the gallery."
});
var CommunityService = class _CommunityService {
  constructor() {
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.analytics = inject(AnalyticsService);
    this.photoStore = inject(PhotoStoreService);
    this.platformId = inject(PLATFORM_ID);
    this.rules = signal([]);
    this.ratings = signal(/* @__PURE__ */ new Map());
    this.myVisits = signal(/* @__PURE__ */ new Map());
    this.visitsOwner = null;
    this.rulesLoaded = false;
    this.ratingsAt = 0;
    this.quest = signal(null);
  }
  // ── Reads ──────────────────────────────────────────────────────────────────
  loadRules() {
    return __async(this, null, function* () {
      if (this.rulesLoaded || !isPlatformBrowser(this.platformId))
        return;
      const { data, error } = yield supabase.from("xp_rules").select("action, xp, label").neq("label", "").order("sort_order");
      if (error || !data)
        return;
      this.rulesLoaded = true;
      this.rules.set(data.map((r) => ({ action: r["action"], xp: r["xp"], label: r["label"] })));
    });
  }
  loadRatings(force = false) {
    return __async(this, null, function* () {
      if (!isPlatformBrowser(this.platformId))
        return;
      if (!force && Date.now() - this.ratingsAt < RATINGS_TTL)
        return;
      this.ratingsAt = Date.now();
      const { data, error } = yield supabase.rpc("place_ratings");
      if (error || !data) {
        this.ratingsAt = 0;
        return;
      }
      const map = /* @__PURE__ */ new Map();
      for (const r of data) {
        map.set(r["slug"], {
          ratingAvg: r["rating_avg"] === null ? null : Number(r["rating_avg"]),
          ratingCount: Number(r["rating_count"] ?? 0),
          visitCount: Number(r["visit_count"] ?? 0),
          photoCount: Number(r["photo_count"] ?? 0)
        });
      }
      this.ratings.set(map);
    });
  }
  getPlace(slug) {
    return __async(this, null, function* () {
      const data = yield this.call("place_community", { p_slug: slug, p_limit: 30 });
      const summary = data["summary"];
      const mine = data["mine"];
      const review = mine?.["review"];
      return {
        summary: {
          ratingAvg: summary["rating_avg"] === null ? null : Number(summary["rating_avg"]),
          ratingCount: Number(summary["rating_count"] ?? 0),
          photoCount: Number(summary["photo_count"] ?? 0),
          visitCount: Number(summary["visit_count"] ?? 0)
        },
        mine: mine ? {
          review: review ? { id: review["id"], rating: Number(review["rating"]), body: review["body"] ?? "" } : null,
          visited: !!mine["visited"],
          onsite: !!mine["onsite"],
          verified: !!mine["verified"],
          pendingPhotos: Number(mine["pending_photos"] ?? 0),
          photoXpLeft: Number(mine["photo_xp_left"] ?? 0)
        } : null,
        photos: (data["photos"] ?? []).map((r) => this.toPhoto(r, slug)),
        featured: (data["featured"] ?? []).map((r) => this.toPhoto(r, slug)),
        reviews: (data["reviews"] ?? []).map((r) => this.toReview(r, slug))
      };
    });
  }
  feed(before) {
    return __async(this, null, function* () {
      const rows = yield this.call("community_feed", { p_limit: 30, p_before: before ?? null });
      return (rows ?? []).map((r) => r["type"] === "photo" ? __spreadValues({ type: "photo" }, this.toPhoto(r, r["slug"])) : __spreadValues({ type: "review" }, this.toReview(r, r["slug"])));
    });
  }
  myCommunity() {
    return __async(this, null, function* () {
      if (!this.auth.isLoggedIn())
        return null;
      const data = yield this.call("my_community", {});
      if (!data)
        return null;
      return {
        visited: (data["visited"] ?? []).map((v) => this.toVisit(v)),
        reviews: Number(data["reviews"] ?? 0),
        photos: Number(data["photos"] ?? 0),
        photosPending: Number(data["photos_pending"] ?? 0),
        likes: Number(data["likes"] ?? 0)
      };
    });
  }
  /** Loads myVisits once per account; a different account (or none) starts from empty. */
  loadMyVisits(force = false) {
    return __async(this, null, function* () {
      const uid = this.auth.user()?.id ?? null;
      if (uid !== this.visitsOwner) {
        this.myVisits.set(/* @__PURE__ */ new Map());
        this.visitsOwner = null;
      }
      if (!uid || !force && this.visitsOwner === uid)
        return;
      const mine = yield this.myCommunity().catch(() => null);
      if (!mine || this.auth.user()?.id !== uid)
        return;
      this.visitsOwner = uid;
      this.myVisits.set(new Map(mine.visited.map((v) => [v.slug, v])));
    });
  }
  loadQuest(force = false) {
    return __async(this, null, function* () {
      const uid = this.auth.user()?.id ?? null;
      if (!force && this.questOwner === uid)
        return;
      this.questOwner = uid;
      try {
        const d = yield this.call("current_quest", {});
        if ((this.auth.user()?.id ?? null) !== uid)
          return;
        this.quest.set(d ? {
          weekStart: d["week_start"],
          title: d["title"],
          blurb: d["blurb"],
          slugs: d["slugs"] ?? [],
          xp: Number(d["xp"] ?? 0),
          done: !!d["done"]
        } : null);
      } catch {
        this.questOwner = void 0;
      }
    });
  }
  /** The signed-in explorer's year on the map; null for a guest. */
  wrapped(year) {
    return __async(this, null, function* () {
      const data = yield this.call("my_wrapped", { p_year: year });
      if (!data)
        return null;
      return {
        year: Number(data["year"] ?? year),
        since: data["since"] ?? null,
        places: (data["places"] ?? []).map((p) => ({
          slug: p["slug"],
          views: Number(p["views"] ?? 0),
          saved: !!p["saved"],
          shared: !!p["shared"]
        })),
        explorers: Number(data["explorers"] ?? 0),
        fewer: Number(data["fewer"] ?? 0),
        visits: Number(data["visits"] ?? 0),
        verified: Number(data["verified"] ?? 0),
        photos: Number(data["photos"] ?? 0),
        xp: Number(data["xp"] ?? 0)
      };
    });
  }
  /** An explorer's passport by account id or invite code; null when nobody matches. */
  passport(who) {
    return __async(this, null, function* () {
      const data = yield this.call("explorer_passport", { p_user: who.id ?? null, p_code: who.code ?? null });
      if (!data)
        return null;
      return {
        author: this.toAuthor(data["author"]),
        code: data["code"] ?? null,
        xp: Number(data["xp"] ?? 0),
        since: data["since"],
        visited: (data["visited"] ?? []).map((v) => this.toVisit(v)),
        photos: (data["photos"] ?? []).map((r) => this.toPhoto(r, r["slug"])),
        photoCount: Number(data["photo_count"] ?? 0),
        reviews: Number(data["reviews"] ?? 0)
      };
    });
  }
  leaderboard(period) {
    return __async(this, null, function* () {
      const { data, error } = yield supabase.rpc("get_leaderboard", { p_limit: 50, p_period: period });
      if (error || !data)
        throw new CommunityError("load", "Could not load the rankings.");
      return data.map((r) => ({
        rank: Number(r["rank"]),
        userId: r["user_id"],
        displayName: r["display_name"],
        photoUrl: r["photo_url"] ?? null,
        level: Number(r["level"] ?? 1),
        xp: Number(r["xp"] ?? 0)
      }));
    });
  }
  // ── Writes (each returns the XP it paid and shows it) ──────────────────────
  postReview(slug, rating, body) {
    return __async(this, null, function* () {
      const r = yield this.call("post_review", { p_slug: slug, p_rating: rating, p_body: body });
      this.userData.applyXpResult(this.toXp(r), body.trim().length >= 40 ? "Review posted" : "Rating saved");
      this.analytics.event("review_posted", { location_slug: slug, rating, with_text: body.trim().length >= 40 });
      void this.loadRatings(true);
    });
  }
  /**
   * Resolves `pending: true` when the photo waits for an admin (anyone but an admin): it pays,
   * and counts as a verified visit, once approved. An admin's own photo is approved at once.
   */
  uploadPhoto(slug, file, caption) {
    return __async(this, null, function* () {
      if (!this.auth.user())
        throw new CommunityError("unauthenticated", MESSAGES["unauthenticated"]);
      if (file.size > MAX_ORIGINAL_BYTES)
        throw new CommunityError("too_big", MESSAGES["too_big"]);
      const image = yield this.decode(file);
      const big = this.resize(image, PHOTO_EDGE);
      const small = this.resize(big, THUMB_EDGE);
      const full = yield this.encode(big, PHOTO_QUALITY, PHOTO_QUALITY_BUSY, PHOTO_CEILING);
      const thumb = yield this.encode(small, THUMB_QUALITY);
      [big, small].forEach((c) => {
        c.width = 0;
        c.height = 0;
      });
      if (full.ext !== thumb.ext)
        throw new CommunityError("invalid_upload", MESSAGES["invalid_upload"]);
      const form = new FormData();
      form.append("photo", full.blob, `photo.${full.ext}`);
      form.append("thumb", thumb.blob, `thumb.${thumb.ext}`);
      const { path, proof } = yield this.photoStore.request("POST", "photos", form);
      try {
        const r = yield this.call("add_place_photo", {
          p_slug: slug,
          p_path: path,
          p_width: full.width,
          p_height: full.height,
          p_caption: caption,
          p_proof: proof
        });
        const pending = !!r["pending"];
        if (!pending)
          this.userData.applyXpResult(this.toXp(r), "Photo posted");
        this.analytics.event("photo_posted", { location_slug: slug, pending });
        return { pending };
      } catch (e) {
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
        throw e;
      }
    });
  }
  deletePost(type, id) {
    return __async(this, null, function* () {
      const r = yield this.call("delete_post", { p_type: type, p_id: id });
      const path = r["path"];
      if (path)
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
      void this.loadRatings(true);
    });
  }
  toggleLike(type, id) {
    return __async(this, null, function* () {
      const r = yield this.call("toggle_like", { p_type: type, p_id: id });
      return { liked: !!r["liked"], likeCount: Number(r["like_count"] ?? 0) };
    });
  }
  report(type, id, reason) {
    return __async(this, null, function* () {
      yield this.call("report_post", { p_type: type, p_id: id, p_reason: reason });
    });
  }
  /** Coordinates when the browser has a fix: within 400 m of the spot pays the on-site bonus. */
  markVisited(slug, coords) {
    return __async(this, null, function* () {
      const r = yield this.call("mark_visited", { p_slug: slug, p_lat: coords?.lat ?? null, p_lon: coords?.lon ?? null });
      const onsite = !!r["onsite"];
      this.userData.applyXpResult(this.toXp(r), onsite ? "Checked in on the spot" : "Marked as visited");
      this.analytics.event("place_visited", { location_slug: slug, onsite });
      void this.loadRatings(true);
      if (this.visitsOwner)
        this.myVisits.update((m) => new Map(m).set(slug, { slug, onsite, verified: m.get(slug)?.verified ?? false, at: (/* @__PURE__ */ new Date()).toISOString() }));
      return { onsite };
    });
  }
  /** A visit an approved photo verified stays: resolves `verified: true` when it was kept. */
  unmarkVisited(slug) {
    return __async(this, null, function* () {
      const r = yield this.call("unmark_visited", { p_slug: slug });
      void this.loadRatings(true);
      const verified = !!r?.["verified"];
      if (!verified && this.visitsOwner)
        this.myVisits.update((m) => {
          const next = new Map(m);
          next.delete(slug);
          return next;
        });
      return { verified };
    });
  }
  // ── Moderation (admin) ─────────────────────────────────────────────────────
  adminQueue() {
    return __async(this, null, function* () {
      const rows = yield this.call("admin_community_queue", { p_limit: 100 });
      return (rows ?? []).map((r) => __spreadProps(__spreadValues({}, r["type"] === "photo" ? __spreadValues({ type: "photo" }, this.toPhoto(r, r["slug"])) : __spreadValues({ type: "review" }, this.toReview(r, r["slug"]))), {
        hidden: !!r["hidden"],
        reports: Number(r["reports"] ?? 0)
      }));
    });
  }
  adminSetHidden(type, id, hidden) {
    return __async(this, null, function* () {
      yield this.call("admin_set_post_hidden", { p_type: type, p_id: id, p_hidden: hidden });
    });
  }
  /**
   * An admin's decision on a waiting photo. Approved: public, the author's verified visit and XP
   * (`feature` also puts it in the place's gallery). Not approved: removed, the author told why
   * (`note`, or a kind default), the files deleted.
   */
  adminReviewPhoto(id, approve, note = "", feature = false) {
    return __async(this, null, function* () {
      const r = yield this.call("admin_review_photo", { p_id: id, p_approve: approve, p_note: note, p_feature: feature });
      const path = r["path"];
      if (path)
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
      void this.loadRatings(true);
    });
  }
  /** An approved photo into the place's gallery (shown with its author's name), or out of it. */
  adminFeaturePhoto(id, featured) {
    return __async(this, null, function* () {
      yield this.call("admin_feature_photo", { p_id: id, p_featured: featured });
    });
  }
  // ── Helpers ────────────────────────────────────────────────────────────────
  photoUrl(path) {
    return this.photoStore.url(path);
  }
  thumbPath(path) {
    return path.replace(/(\.\w+)$/, "_t$1");
  }
  /** One RPC call; a refusal in the JSON (`{error}`) and a transport error both throw. */
  call(fn, args) {
    return __async(this, null, function* () {
      const { data, error } = yield supabase.rpc(fn, args);
      if (error)
        throw new CommunityError("network", "Something went wrong. Check your connection and try again.");
      const code = data?.["error"];
      if (typeof code === "string")
        throw new CommunityError(code, MESSAGES[code] ?? "That did not work. Try again.");
      return data;
    });
  }
  toXp(r) {
    return { gained: Number(r["gained"] ?? 0), xp: Number(r["xp"] ?? 0), level: Number(r["level"] ?? 1) };
  }
  toAuthor(a) {
    return {
      id: a?.["id"] ?? "",
      name: a?.["name"] ?? "Explorer",
      photo: a?.["photo"] ?? null,
      level: Number(a?.["level"] ?? 1),
      admin: !!a?.["admin"]
    };
  }
  toVisit(v) {
    return { slug: v["slug"], onsite: !!v["onsite"], verified: !!v["verified"], at: v["at"] };
  }
  toPhoto(r, slug) {
    const path = r["path"];
    return {
      id: r["id"],
      slug,
      path,
      url: this.photoUrl(path),
      thumbUrl: this.photoUrl(this.thumbPath(path)),
      width: r["width"] ?? null,
      height: r["height"] ?? null,
      caption: r["caption"] ?? "",
      likeCount: Number(r["like_count"] ?? 0),
      createdAt: r["created_at"],
      liked: !!r["liked"],
      pending: !!r["pending"],
      featured: !!r["featured"],
      author: this.toAuthor(r["author"])
    };
  }
  toReview(r, slug) {
    return {
      id: r["id"],
      slug,
      rating: Number(r["rating"]),
      body: r["body"] ?? "",
      likeCount: Number(r["like_count"] ?? 0),
      createdAt: r["created_at"],
      edited: !!r["edited"],
      liked: !!r["liked"],
      visited: !!r["visited"],
      verified: !!r["verified"],
      author: this.toAuthor(r["author"])
    };
  }
  decode(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new CommunityError("unsupported", MESSAGES["unsupported"]));
      };
      img.src = url;
    });
  }
  /**
   * Down to `edge` on the long side, halving first while the picture is more than twice
   * the target. One big drawImage skips pixels (Safari ignores imageSmoothingQuality), which
   * broke fine detail into jaggies: SSIM 0.86 one-step vs 0.96 halved on 24 MP iPhone
   * shots in WebKit. Halving also keeps every canvas far under iOS's 16.7 MP limit.
   */
  resize(src, edge) {
    const sw = src instanceof HTMLImageElement ? src.naturalWidth : src.width;
    const sh = src instanceof HTMLImageElement ? src.naturalHeight : src.height;
    const scale = Math.min(1, edge / Math.max(sw, sh));
    const width = Math.round(sw * scale);
    const height = Math.round(sh * scale);
    let from = src;
    let w = sw;
    let h = sh;
    while (w / 2 >= width && h / 2 >= height) {
      w = Math.round(w / 2);
      h = Math.round(h / 2);
      const step = this.draw(from, w, h);
      if (from !== src && from instanceof HTMLCanvasElement) {
        from.width = 0;
        from.height = 0;
      }
      from = step;
    }
    const out = this.draw(from, width, height);
    if (from !== src && from instanceof HTMLCanvasElement) {
      from.width = 0;
      from.height = 0;
    }
    return out;
  }
  draw(src, width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(src, 0, 0, width, height);
    return canvas;
  }
  /**
   * Re-encoded on the device, which also strips the phone's EXIF (GPS of their home, camera
   * serial) before anything leaves it. WebP by libwebp in every browser: Safari cannot encode
   * WebP from a canvas, so every iPhone photo used to leave as a JPEG twice the size. If the
   * encoder cannot load, the browser's own: WebP where it can, else JPEG (Safari answers a
   * WebP request with PNG, so the type is checked).
   */
  encode(_0, _1) {
    return __async(this, arguments, function* (canvas, quality, busyQuality = quality, ceiling = Infinity) {
      const { width, height } = canvas;
      try {
        const encode = yield this.webpEncoder();
        const data = canvas.getContext("2d").getImageData(0, 0, width, height);
        let buf = yield encode(data, { quality, use_sharp_yuv: 1 });
        if (buf.byteLength > ceiling)
          buf = yield encode(data, { quality: busyQuality, use_sharp_yuv: 1 });
        return { blob: new Blob([buf], { type: "image/webp" }), ext: "webp", width, height };
      } catch {
        const toBlob = (type, q) => new Promise((r) => canvas.toBlob(r, type, q));
        const webp = yield toBlob("image/webp", quality / 100);
        if (webp?.type === "image/webp")
          return { blob: webp, ext: "webp", width, height };
        const jpeg = yield toBlob("image/jpeg", quality / 100);
        if (!jpeg)
          throw new CommunityError("unsupported", MESSAGES["unsupported"]);
        return { blob: jpeg, ext: "jpg", width, height };
      }
    });
  }
  /** libwebp as WebAssembly (~115 KB gzipped), fetched on the first upload only; the wasm ships in /wasm. */
  webpEncoder() {
    this.webpEncode ??= import("./chunk-7F5S4T2E.js").then((m) => __async(this, null, function* () {
      yield m.init({ locateFile: (file) => new URL(`wasm/${file}`, document.baseURI).href });
      return m.default;
    }));
    this.webpEncode.catch(() => {
      this.webpEncode = void 0;
    });
    return this.webpEncode;
  }
  static {
    this.\u0275fac = function CommunityService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CommunityService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CommunityService, factory: _CommunityService.\u0275fac, providedIn: "root" });
  }
};

export {
  CommunityService
};
//# sourceMappingURL=chunk-W2GOSPPY.js.map
