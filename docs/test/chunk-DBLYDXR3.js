import {
  NotificationService
} from "./chunk-OXXQQYXC.js";
import {
  AuthService,
  supabase
} from "./chunk-7ZO25RHP.js";
import {
  CommunityError,
  UserRole
} from "./chunk-QD6JTEKE.js";
import {
  BASE_URL
} from "./chunk-4CG2YBOQ.js";
import {
  toObservable
} from "./chunk-VBEFZ6GR.js";
import {
  PLATFORM_ID,
  computed,
  effect,
  filter,
  firstValueFrom,
  inject,
  isPlatformBrowser,
  of,
  signal,
  timeout,
  ɵɵdefineInjectable
} from "./chunk-RMIAQS63.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/utils/level.utils.ts
var LEVELS = [
  {
    id: 1,
    name: "Explorer",
    icon: "compass",
    minXp: 0,
    description: "You've just arrived on the island.",
    perk: "Post photos, rate places and climb the rankings"
  },
  {
    id: 2,
    name: "Wanderer",
    icon: "footprints",
    minXp: 150,
    description: "Venturing beyond the tourist trail.",
    perk: "Wanderer badge on your photos and reviews"
  },
  {
    id: 3,
    name: "Scout",
    icon: "binoculars",
    minXp: 500,
    description: "You've got a nose for hidden spots.",
    perk: "Scout badge and a blue ring on your profile"
  },
  {
    id: 4,
    name: "Navigator",
    icon: "anchor",
    minXp: 1500,
    description: "You know the coastline by heart.",
    perk: "Gold Navigator badge and ring"
  },
  {
    id: 5,
    name: "Pioneer",
    icon: "flame",
    minXp: 4e3,
    description: "Discovered Malta's best kept secrets.",
    perk: "Pioneer flame badge"
  },
  {
    id: 6,
    name: "Legend",
    icon: "crown",
    minXp: 1e4,
    description: "A true islander. Malta runs in your veins.",
    perk: "The Legend crown, for good"
  }
];
function getLevel(id) {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[0];
}
function getLevelForXp(xp) {
  let result = LEVELS[0];
  for (const level of LEVELS)
    if (xp >= level.minXp)
      result = level;
  return result;
}
function getNextLevel(currentId) {
  return LEVELS.find((l) => l.id === currentId + 1) ?? null;
}
function levelProgress(xp) {
  const current = getLevelForXp(xp);
  const next = getNextLevel(current.id);
  if (!next)
    return 1;
  return Math.min(1, Math.max(0, (xp - current.minXp) / (next.minXp - current.minXp)));
}

// src/app/map/core/utils/passport.util.ts
function passportLink(code) {
  return `${BASE_URL}/malta/passport/?u=${encodeURIComponent(code)}`;
}
function tripLink(slugs, code) {
  const by = code ? `&by=${encodeURIComponent(code)}` : "";
  return `${BASE_URL}/malta/trip/?p=${slugs.map(encodeURIComponent).join(",")}${by}`;
}
function togetherLink(token) {
  return `${BASE_URL}/malta/together/?t=${encodeURIComponent(token)}`;
}
function parseTrip(param, known) {
  const seen = /* @__PURE__ */ new Set();
  for (const raw of (param ?? "").split(",")) {
    const slug = raw.trim().toLowerCase();
    if (known.has(slug))
      seen.add(slug);
  }
  return [...seen];
}
var MILESTONES = [1, 5, 10, 15, 20, 30, 45, 60];
function nextMilestone(visited, total) {
  return [...MILESTONES, total].find((m) => m > visited && m <= total) ?? null;
}

// src/app/map/core/config/photos.config.ts
var PHOTOS_URL = "https://malta-map-photos.johnfabiomb.workers.dev";

// src/app/map/core/services/photo-store.service.ts
var PHOTO_MESSAGES = {
  unauthenticated: "Sign in to take part.",
  forbidden: "Only the author can do that.",
  too_many: "That's a lot for one day. Try again tomorrow.",
  too_big: "That photo is too big. Try one under 50 MB.",
  invalid_upload: "This photo couldn't be prepared. Try another one.",
  unsupported: "This photo format can't be read here. Try a JPG or PNG."
};
var UPLOAD_FAILED = "The photo could not be uploaded. Check your connection and try again.";
var PHOTO_EDGE = 2048;
var THUMB_EDGE = 640;
var PHOTO_QUALITY = 85;
var PHOTO_QUALITY_BUSY = 80;
var PHOTO_CEILING = 700 * 1024;
var THUMB_QUALITY = 75;
var MAX_ORIGINAL_BYTES = 50 * 1024 * 1024;
var PhotoStoreService = class _PhotoStoreService {
  url(path) {
    return `${PHOTOS_URL}/${path}`;
  }
  /** The grid-sized copy stored beside every photo. */
  thumbUrl(path) {
    return this.url(path.replace(/(\.\w+)$/, "_t$1"));
  }
  /**
   * Shrinks a photo on the device and stores it with its thumbnail. A 5 MB iPhone photo leaves
   * as ~430 KB, so it uploads in seconds on mobile data. The caller registers the returned path
   * with its RPC, and deletes it again if that fails (a file nothing points at is never shown).
   */
  uploadPhoto(file) {
    return __async(this, null, function* () {
      if (file.size > MAX_ORIGINAL_BYTES)
        throw new CommunityError("too_big", PHOTO_MESSAGES["too_big"]);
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
        throw new CommunityError("invalid_upload", PHOTO_MESSAGES["invalid_upload"]);
      const form = new FormData();
      form.append("photo", full.blob, `photo.${full.ext}`);
      form.append("thumb", thumb.blob, `thumb.${thumb.ext}`);
      const { path, proof } = yield this.request("POST", "photos", form);
      return { path, proof, width: full.width, height: full.height };
    });
  }
  // The token is read from the cached session: if it expired offline, the Worker answers an error that surfaces as a generic upload failure.
  // Every non-OK answer without a known code becomes the "check your connection" message, even a real server fault.
  request(method, route, body) {
    return __async(this, null, function* () {
      const token = (yield supabase.auth.getSession()).data.session?.access_token;
      if (!token)
        throw new CommunityError("unauthenticated", PHOTO_MESSAGES["unauthenticated"]);
      let res;
      try {
        res = yield fetch(this.url(route), { method, body, headers: { authorization: `Bearer ${token}` } });
      } catch {
        throw new CommunityError("upload", UPLOAD_FAILED);
      }
      if (res.status === 204)
        return null;
      const data = yield res.json().catch(() => ({}));
      const code = data["error"];
      if (!res.ok)
        throw new CommunityError(typeof code === "string" ? code : "upload", PHOTO_MESSAGES[code] ?? UPLOAD_FAILED);
      return data;
    });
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
        reject(new CommunityError("unsupported", PHOTO_MESSAGES["unsupported"]));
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
          throw new CommunityError("unsupported", PHOTO_MESSAGES["unsupported"]);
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
    this.\u0275fac = function PhotoStoreService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PhotoStoreService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PhotoStoreService, factory: _PhotoStoreService.\u0275fac, providedIn: "root" });
  }
};

// src/app/map/core/services/user-data.service.ts
var CACHE_KEY = "vm_ud";
var CACHE_TTL = 24 * 60 * 60 * 1e3;
var GUEST_SAVED_KEY = "vm_saved_guest";
var PENDING_SAVED_KEY = "vm_saved_pending";
var UserDataService = class _UserDataService {
  // Browser only. The effect below is the single place that loads or clears the record, keyed on the signed-in user's id.
  constructor() {
    this.authService = inject(AuthService);
    this.platformId = inject(PLATFORM_ID);
    this.notificationService = inject(NotificationService);
    this.photoStore = inject(PhotoStoreService);
    this.savedLocations = signal(/* @__PURE__ */ new Set());
    this.role = signal(UserRole.Explorer);
    this.level = signal(1);
    this.xp = signal(0);
    this.receiveUpdates = signal(true);
    this.emailTags = signal(true);
    this.createdAt = signal(null);
    this.referralCode = signal(null);
    this.phone = signal(null);
    this.levelUpToast = signal(null);
    this.xpToast = signal(null);
    this.needsDisplayName = computed(() => this.authService.isLoggedIn() && !this.authService.user()?.user_metadata?.["full_name"]);
    this._featureAccess = signal(null);
    this.groupsUnlocked = computed(() => this._featureAccess()?.groups !== false);
    this.isAdmin = computed(() => this.role() === UserRole.Admin);
    this.isGuide = computed(() => this.role() === UserRole.Guide);
    this.canSetPrice = computed(() => this.isAdmin() || this.isGuide());
    this.levelInfo = computed(() => this.isAdmin() ? getLevel(6) : getLevelForXp(this.xp()));
    this.xpProgress = computed(() => this.isAdmin() ? 1 : levelProgress(this.xp()));
    this.nextLevelXp = computed(() => {
      const next = getNextLevel(this.levelInfo().id);
      return next && !this.isAdmin() ? Math.max(0, next.minXp - this.xp()) : null;
    });
    this.referralLink = computed(() => {
      const code = this.referralCode();
      return code ? passportLink(code) : null;
    });
    this.saveDebounceTimer = null;
    this.loadedUserId = null;
    this.loadedFor = signal(null);
    this.loadedFor$ = toObservable(this.loadedFor);
    if (isPlatformBrowser(this.platformId)) {
      document.addEventListener("visibilitychange", () => {
        const uid = this.loadedUserId;
        if (document.visibilityState === "hidden" && uid && this.saveDebounceTimer !== null)
          void this.flushSaved(uid);
      });
      this.savedLocations.set(this.readGuestSaved());
      effect(() => {
        const user = this.authService.user();
        const uid = user?.id ?? null;
        if (uid === this.loadedUserId)
          return;
        this.loadedUserId = uid;
        if (user) {
          this.loadUserData(user.id);
        } else {
          this.clearAllCaches();
          this.savedLocations.set(this.readGuestSaved());
          this.role.set(UserRole.Explorer);
          this.level.set(1);
          this.xp.set(0);
          this.receiveUpdates.set(true);
          this.emailTags.set(true);
          this.createdAt.set(null);
          this.referralCode.set(null);
          this._featureAccess.set(null);
        }
      });
    }
  }
  readCache(uid) {
    try {
      const raw = localStorage.getItem(`${CACHE_KEY}_${uid}`);
      if (!raw)
        return null;
      const { data, ts } = JSON.parse(raw);
      if (Date.now() - ts > CACHE_TTL)
        return null;
      return data;
    } catch {
      return null;
    }
  }
  writeCache(uid, data) {
    try {
      localStorage.setItem(`${CACHE_KEY}_${uid}`, JSON.stringify({ data, ts: Date.now() }));
    } catch {
    }
  }
  clearAllCaches() {
    try {
      Object.keys(localStorage).filter((k) => k.startsWith(CACHE_KEY)).forEach((k) => localStorage.removeItem(k));
    } catch {
    }
  }
  applyData(data) {
    this.savedLocations.set(new Set(data.savedLocations));
    this.role.set(data.role);
    this.level.set(data.level);
    this.xp.set(data.xp ?? 0);
    this.receiveUpdates.set(data.receiveUpdates);
    this.emailTags.set(data.emailTags ?? true);
    this.createdAt.set(data.createdAt);
    this._featureAccess.set(data.featureAccess ?? null);
    this.referralCode.set(data.referralCode ?? null);
    this.phone.set(data.phone ?? null);
  }
  // Throws when the database refuses the new address, so the dialog shows the failure instead of a photo nobody else sees.
  uploadAvatar(file) {
    return __async(this, null, function* () {
      const user = this.authService.user();
      if (!user)
        throw new Error("Not authenticated");
      const form = new FormData();
      const compressed = yield this.compressAvatar(file);
      form.append("photo", compressed, compressed.type === "image/webp" ? "avatar.webp" : "avatar.jpg");
      const { url } = yield this.photoStore.request("POST", "avatar", form);
      const { error } = yield supabase.from("users").update({ photo_url: url }).eq("id", user.id);
      if (error)
        throw new Error("Could not save the photo");
      yield supabase.auth.updateUser({ data: { avatar_url: url } });
    });
  }
  // Canvas-based compression: center-crop to 300×300, WebP @ 80% quality
  // Matches project thumbnail pipeline (convert-to-webp.js: quality 80, fit cover)
  compressAvatar(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const SIZE = 300;
        const canvas = document.createElement("canvas");
        canvas.width = SIZE;
        canvas.height = SIZE;
        const ctx = canvas.getContext("2d");
        const s = Math.min(img.width, img.height);
        const sx = (img.width - s) / 2;
        const sy = (img.height - s) / 2;
        ctx.drawImage(img, sx, sy, s, s, 0, 0, SIZE, SIZE);
        canvas.toBlob((webp) => {
          if (webp?.type === "image/webp") {
            resolve(webp);
            return;
          }
          canvas.toBlob((jpeg) => jpeg ? resolve(jpeg) : reject(new Error("Compression failed")), "image/jpeg", 0.85);
        }, "image/webp", 0.8);
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Image load failed"));
      };
      img.src = objectUrl;
    });
  }
  // Writes the name twice: users.display_name first (throws if refused), then the auth metadata.
  updateProfile(data) {
    return __async(this, null, function* () {
      const user = this.authService.user();
      if (!user)
        throw new Error("Not authenticated");
      const name = data.displayName.trim();
      if (!name)
        throw new Error("Name is required");
      const update = { display_name: name };
      if (data.phone !== void 0)
        update["phone"] = data.phone || null;
      const { error } = yield supabase.from("users").update(update).eq("id", user.id);
      if (error)
        throw new Error("Could not save the profile");
      yield supabase.auth.updateUser({ data: { full_name: name } });
      if (data.phone !== void 0)
        this.phone.set(data.phone || null);
    });
  }
  /**
   * Resolves once the signed-in person's record is applied, so `isAdmin()` and friends are
   * answers rather than defaults. Immediate for a guest; gives up after 8 s (offline), at
   * which point the defaults stand.
   */
  whenLoaded() {
    const uid = this.authService.user()?.id;
    if (!uid)
      return Promise.resolve();
    return firstValueFrom(this.loadedFor$.pipe(filter((id) => id === uid), timeout({ first: 8e3, with: () => of(null) })));
  }
  // With a cache, the person is "loaded" at once and the refresh runs unawaited (its errors are swallowed); without one, loadedFor is set only after the fetch ends, even if it failed.
  loadUserData(uid) {
    return __async(this, null, function* () {
      const cached = this.readCache(uid);
      if (cached) {
        this.applyData(cached);
        this.loadedFor.set(uid);
        this.fetchAndApply(uid).catch(() => {
        });
        return;
      }
      try {
        yield this.fetchAndApply(uid);
      } finally {
        this.loadedFor.set(uid);
      }
    });
  }
  // Runs on every sign-in or page load (identity change). Error path: returns silently and keeps whatever is already shown.
  fetchAndApply(uid) {
    return __async(this, null, function* () {
      const { data, error } = yield supabase.from("users").select("saved_locations, role, level, xp, receive_updates, email_tags, feature_access, created_at, referral_code, phone").eq("id", uid).maybeSingle();
      if (error)
        return;
      if (data) {
        const createdAt = data["created_at"] ? new Date(data["created_at"]).getTime() : null;
        const xp = data["xp"] ?? 0;
        const pending = this.readPendingSaved(uid);
        const savedSlugs = pending ?? data["saved_locations"] ?? [];
        const userData = {
          savedLocations: savedSlugs,
          role: data["role"] ?? UserRole.Explorer,
          level: data["level"] ?? 1,
          xp,
          receiveUpdates: data["receive_updates"] ?? true,
          emailTags: data["email_tags"] ?? true,
          createdAt,
          featureAccess: data["feature_access"],
          referralCode: data["referral_code"] ?? null,
          phone: data["phone"] ?? null
        };
        this.applyData(userData);
        this.writeCache(uid, userData);
        if (pending)
          void this.flushSaved(uid);
        if (xp === 0 && savedSlugs.length > 0) {
          yield Promise.all(savedSlugs.map((slug) => supabase.rpc("award_xp", { p_action: "location_saved", p_ref_id: slug })));
          const { data: refreshed } = yield supabase.from("users").select("xp, level").eq("id", uid).maybeSingle();
          if (refreshed) {
            const newXp = refreshed["xp"] ?? 0;
            const newLevel = refreshed["level"] ?? 1;
            this.xp.set(newXp);
            this.level.set(newLevel);
            this.writeCache(uid, __spreadProps(__spreadValues({}, userData), { xp: newXp, level: newLevel }));
          }
        }
        yield this.mergeGuestSaved(uid, userData);
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        void this.awardXp("daily_active", today, "Welcome back");
      } else {
        const user = this.authService.user();
        const now = Date.now();
        const userData = {
          savedLocations: [],
          role: UserRole.Explorer,
          level: 1,
          xp: 0,
          receiveUpdates: true,
          createdAt: now
        };
        yield supabase.from("users").upsert({
          id: uid,
          email: user.email ?? "",
          display_name: user.user_metadata?.["full_name"] ?? null,
          photo_url: user.user_metadata?.["avatar_url"] ?? null,
          saved_locations: [],
          receive_updates: true
        }, { onConflict: "id", ignoreDuplicates: true });
        this.applyData(userData);
        this.writeCache(uid, userData);
      }
    });
  }
  /**
   * Places saved as a guest join the account on sign-in (union, nothing lost), and
   * each newly saved one earns its XP like a save made while signed in.
   */
  mergeGuestSaved(uid, userData) {
    return __async(this, null, function* () {
      const guest = this.readGuestSaved();
      if (!guest.size)
        return;
      const merged = [.../* @__PURE__ */ new Set([...userData.savedLocations, ...guest])];
      const added = merged.filter((slug) => !userData.savedLocations.includes(slug));
      this.writeGuestSaved(/* @__PURE__ */ new Set());
      if (!added.length)
        return;
      this.savedLocations.set(new Set(merged));
      yield supabase.from("users").update({ saved_locations: merged }).eq("id", uid);
      this.writeCache(uid, __spreadProps(__spreadValues({}, userData), { savedLocations: merged }));
      for (const slug of added)
        yield this.awardXp("location_saved", slug);
    });
  }
  readGuestSaved() {
    if (!isPlatformBrowser(this.platformId))
      return /* @__PURE__ */ new Set();
    try {
      return new Set(JSON.parse(localStorage.getItem(GUEST_SAVED_KEY) ?? "[]"));
    } catch {
      return /* @__PURE__ */ new Set();
    }
  }
  writeGuestSaved(slugs) {
    try {
      if (slugs.size)
        localStorage.setItem(GUEST_SAVED_KEY, JSON.stringify([...slugs]));
      else
        localStorage.removeItem(GUEST_SAVED_KEY);
    } catch {
    }
  }
  /** For actions the app witnesses itself (open, save, share, a new day). */
  // Errors and server refusals ("error" in the answer) are silent: no XP is shown and nothing is retried.
  awardXp(action, refId, reason) {
    return __async(this, null, function* () {
      if (!isPlatformBrowser(this.platformId))
        return;
      if (!this.authService.user())
        return;
      const { data, error } = yield supabase.rpc("award_xp", {
        p_action: action,
        p_ref_id: refId ?? null
      });
      const r = data;
      if (error || !r || r["error"])
        return;
      this.applyXpResult({ gained: Number(r["gained"] ?? 0), xp: Number(r["xp"] ?? this.xp()), level: Number(r["level"] ?? this.level()) }, reason);
    });
  }
  /**
   * Every XP-paying answer from the server comes through here: the signals and cache
   * follow the server's numbers, the "+N XP" pill shows when there is a reason to say,
   * and a new level gets its own moment and a notification.
   */
  // Not called for the XP read at sign-in (applyData sets the signals directly), so a login never produces a level-up toast.
  applyXpResult(result, reason) {
    const user = this.authService.user();
    if (!user)
      return;
    const prevLevel = this.levelInfo().id;
    this.xp.set(result.xp);
    this.level.set(result.level);
    const cached = this.readCache(user.id);
    if (cached)
      this.writeCache(user.id, __spreadProps(__spreadValues({}, cached), { xp: result.xp, level: result.level }));
    if (result.gained > 0 && reason) {
      clearTimeout(this.xpToastTimer);
      this.xpToast.set({ gained: result.gained, reason, id: Date.now() });
      this.xpToastTimer = setTimeout(() => this.xpToast.set(null), 2600);
    }
    const now = this.levelInfo();
    if (now.id > prevLevel && !this.isAdmin()) {
      this.levelUpToast.set(now);
      setTimeout(() => {
        if (this.levelUpToast()?.id === now.id)
          this.levelUpToast.set(null);
      }, 4e3);
      void this.notificationService.createLevelUpNotification(now);
    }
  }
  // Guests: saved on the phone only. Signed in: the slug earns XP when added (the server decides if it pays), then the whole list is written back (debounced).
  toggleSaveLocation(slug) {
    return __async(this, null, function* () {
      const user = this.authService.user();
      const isSaved = this.savedLocations().has(slug);
      this.savedLocations.update((s) => {
        const n = new Set(s);
        isSaved ? n.delete(slug) : n.add(slug);
        return n;
      });
      if (!user) {
        this.writeGuestSaved(this.savedLocations());
        return;
      }
      if (!isSaved) {
        void this.awardXp("location_saved", slug, "Place saved");
      }
      this.persistSaved(user.id);
    });
  }
  /**
   * Adds several places at once (a trip list a friend shared): one write, and no XP, which
   * is for choosing a place yourself, not for copying someone's list. Returns how many were new.
   */
  saveLocations(slugs) {
    const before = this.savedLocations();
    const added = slugs.filter((s) => !before.has(s));
    if (!added.length)
      return 0;
    this.savedLocations.set(/* @__PURE__ */ new Set([...before, ...added]));
    const user = this.authService.user();
    if (user)
      this.persistSaved(user.id);
    else
      this.writeGuestSaved(this.savedLocations());
    return added.length;
  }
  /**
   * Debounced: a run of taps becomes one write of the whole list. The list is kept on the
   * device at once (cache + pending), so nothing waits on the timer to survive a reload.
   */
  // The whole list is written each time, so two tabs or devices saving at once overwrite each other (last write wins).
  persistSaved(userId) {
    const slugs = [...this.savedLocations()];
    this.writePendingSaved(userId, slugs);
    const cached = this.readCache(userId);
    if (cached)
      this.writeCache(userId, __spreadProps(__spreadValues({}, cached), { savedLocations: slugs }));
    if (this.saveDebounceTimer !== null)
      clearTimeout(this.saveDebounceTimer);
    this.saveDebounceTimer = setTimeout(() => void this.flushSaved(userId), 800);
  }
  /** Sends the saved list now. A failed write keeps it pending, to be sent on the next load. */
  flushSaved(userId) {
    return __async(this, null, function* () {
      if (this.saveDebounceTimer !== null) {
        clearTimeout(this.saveDebounceTimer);
        this.saveDebounceTimer = null;
      }
      const slugs = [...this.savedLocations()];
      const { error } = yield supabase.from("users").update({ saved_locations: slugs }).eq("id", userId);
      if (error)
        return;
      if (JSON.stringify(this.readPendingSaved(userId)) === JSON.stringify(slugs))
        this.writePendingSaved(userId, null);
    });
  }
  readPendingSaved(uid) {
    try {
      const all = JSON.parse(localStorage.getItem(PENDING_SAVED_KEY) ?? "{}");
      return Array.isArray(all[uid]) ? all[uid] : null;
    } catch {
      return null;
    }
  }
  writePendingSaved(uid, slugs) {
    try {
      const all = JSON.parse(localStorage.getItem(PENDING_SAVED_KEY) ?? "{}");
      if (slugs)
        all[uid] = slugs;
      else
        delete all[uid];
      if (Object.keys(all).length)
        localStorage.setItem(PENDING_SAVED_KEY, JSON.stringify(all));
      else
        localStorage.removeItem(PENDING_SAVED_KEY);
    } catch {
    }
  }
  isLocationSaved(slug) {
    return this.savedLocations().has(slug);
  }
  // Optimistic, and put back if the database refuses, so the switch never shows a choice that was not saved.
  setReceiveUpdates(value) {
    return __async(this, null, function* () {
      const user = this.authService.user();
      if (!user || this.receiveUpdates() === value)
        return;
      this.receiveUpdates.set(value);
      const { error } = yield supabase.from("users").update({ receive_updates: value }).eq("id", user.id);
      if (error) {
        this.receiveUpdates.set(!value);
        return;
      }
      const cached = this.readCache(user.id);
      if (cached)
        this.writeCache(user.id, __spreadProps(__spreadValues({}, cached), { receiveUpdates: value }));
    });
  }
  setEmailTags(value) {
    return __async(this, null, function* () {
      const user = this.authService.user();
      if (!user || this.emailTags() === value)
        return;
      this.emailTags.set(value);
      const { error } = yield supabase.from("users").update({ email_tags: value }).eq("id", user.id);
      if (error) {
        this.emailTags.set(!value);
        return;
      }
      const cached = this.readCache(user.id);
      if (cached)
        this.writeCache(user.id, __spreadProps(__spreadValues({}, cached), { emailTags: value }));
    });
  }
  static {
    this.\u0275fac = function UserDataService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UserDataService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UserDataService, factory: _UserDataService.\u0275fac, providedIn: "root" });
  }
};

export {
  PHOTO_MESSAGES,
  PhotoStoreService,
  LEVELS,
  getLevel,
  getNextLevel,
  passportLink,
  tripLink,
  togetherLink,
  parseTrip,
  nextMilestone,
  UserDataService
};
//# sourceMappingURL=chunk-DBLYDXR3.js.map
