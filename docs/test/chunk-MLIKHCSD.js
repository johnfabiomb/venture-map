import {
  UserDataService
} from "./chunk-7WWMIM3U.js";
import {
  CommunityError
} from "./chunk-YLTD74ZE.js";
import {
  AuthService,
  supabase
} from "./chunk-CP6KJD27.js";
import {
  AnalyticsService
} from "./chunk-PEVLAN4G.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-OPOWX75C.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/services/community.service.ts
var BUCKET = "place-photos";
var PHOTO_EDGE = 1600;
var THUMB_EDGE = 480;
var RATINGS_TTL = 10 * 60 * 1e3;
var MESSAGES = {
  unauthenticated: "Sign in to take part.",
  unknown_place: "Posting about this place opens soon.",
  invalid_rating: "Pick from 1 to 5 stars.",
  too_many: "That's a lot for one day. Try again tomorrow.",
  not_uploaded: "The photo did not finish uploading. Try again.",
  own_post: "You can't like your own post.",
  forbidden: "Only the author can do that.",
  not_found: "That post is gone.",
  unsupported: "This photo format can't be read here. Try a JPG or PNG."
};
var CommunityService = class _CommunityService {
  constructor() {
    this.auth = inject(AuthService);
    this.userData = inject(UserDataService);
    this.analytics = inject(AnalyticsService);
    this.platformId = inject(PLATFORM_ID);
    this.rules = signal([]);
    this.ratings = signal(/* @__PURE__ */ new Map());
    this.rulesLoaded = false;
    this.ratingsAt = 0;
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
          photoXpLeft: Number(mine["photo_xp_left"] ?? 0)
        } : null,
        photos: (data["photos"] ?? []).map((r) => this.toPhoto(r, slug)),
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
        visited: (data["visited"] ?? []).map((v) => ({ slug: v["slug"], onsite: !!v["onsite"], at: v["at"] })),
        reviews: Number(data["reviews"] ?? 0),
        photos: Number(data["photos"] ?? 0),
        likes: Number(data["likes"] ?? 0)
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
  uploadPhoto(slug, file, caption) {
    return __async(this, null, function* () {
      const uid = this.auth.user()?.id;
      if (!uid)
        throw new CommunityError("unauthenticated", MESSAGES["unauthenticated"]);
      const image = yield this.decode(file);
      const full = yield this.encode(image, PHOTO_EDGE);
      const thumb = yield this.encode(image, THUMB_EDGE);
      const id = crypto.randomUUID();
      const path = `${uid}/${id}.${full.ext}`;
      const thumbPath = this.thumbPath(path);
      const store = supabase.storage.from(BUCKET);
      const up = yield store.upload(path, full.blob, { contentType: full.blob.type, upsert: false });
      if (up.error)
        throw new CommunityError("upload", "The photo could not be uploaded. Check your connection and try again.");
      yield store.upload(thumbPath, thumb.blob, { contentType: thumb.blob.type, upsert: false });
      try {
        const r = yield this.call("add_place_photo", {
          p_slug: slug,
          p_path: path,
          p_width: full.width,
          p_height: full.height,
          p_caption: caption
        });
        this.userData.applyXpResult(this.toXp(r), "Photo posted");
        this.analytics.event("photo_posted", { location_slug: slug });
      } catch (e) {
        yield store.remove([path, thumbPath]);
        throw e;
      }
    });
  }
  deletePost(type, id) {
    return __async(this, null, function* () {
      const r = yield this.call("delete_post", { p_type: type, p_id: id });
      const path = r["path"];
      if (path)
        yield supabase.storage.from(BUCKET).remove([path, this.thumbPath(path)]);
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
      return { onsite };
    });
  }
  unmarkVisited(slug) {
    return __async(this, null, function* () {
      yield this.call("unmark_visited", { p_slug: slug });
      void this.loadRatings(true);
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
  // ── Helpers ────────────────────────────────────────────────────────────────
  photoUrl(path) {
    return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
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
   * Resized to `edge` on the long side and re-encoded, which also strips the phone's
   * EXIF (GPS of their home, camera serial) before anything leaves the device.
   * WebP where the browser can encode it; older Safari silently returns PNG for a
   * WebP request, so the result type is checked and JPEG used instead.
   */
  encode(img, edge) {
    return __async(this, null, function* () {
      const scale = Math.min(1, edge / Math.max(img.naturalWidth, img.naturalHeight));
      const width = Math.round(img.naturalWidth * scale);
      const height = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      const toBlob = (type, q) => new Promise((r) => canvas.toBlob(r, type, q));
      const webp = yield toBlob("image/webp", 0.82);
      if (webp?.type === "image/webp")
        return { blob: webp, ext: "webp", width, height };
      const jpeg = yield toBlob("image/jpeg", 0.84);
      if (!jpeg)
        throw new CommunityError("unsupported", MESSAGES["unsupported"]);
      return { blob: jpeg, ext: "jpg", width, height };
    });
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
//# sourceMappingURL=chunk-MLIKHCSD.js.map
