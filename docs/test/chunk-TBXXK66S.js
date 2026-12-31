import {
  PHOTO_MESSAGES,
  PhotoStoreService,
  UserDataService
} from "./chunk-DBLYDXR3.js";
import {
  AuthService,
  supabase
} from "./chunk-7ZO25RHP.js";
import {
  CommunityError
} from "./chunk-QD6JTEKE.js";
import {
  AnalyticsService
} from "./chunk-GN2RFBWU.js";
import {
  PLATFORM_ID,
  inject,
  isPlatformBrowser,
  signal,
  ɵɵdefineInjectable
} from "./chunk-RMIAQS63.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/services/community.service.ts
var RATINGS_TTL = 10 * 60 * 1e3;
var SPOTS_TTL = 5 * 60 * 1e3;
var FACES = 5;
var MESSAGES = __spreadProps(__spreadValues({}, PHOTO_MESSAGES), {
  unknown_place: "Posting about this place opens soon.",
  invalid_rating: "Pick from 1 to 5 stars.",
  not_uploaded: "The photo did not finish uploading. Try again.",
  own_post: "You can't like your own post.",
  not_found: "That post is gone.",
  outside_malta: "Spots need to be in Malta, Gozo or Comino. Move the pin onto the islands.",
  invalid_path: "The photo did not finish uploading. Try again.",
  empty: "Write something first.",
  already_approved: "That photo is already approved. Remove it instead.",
  not_approved: "Approve the photo before adding it to the gallery.",
  hidden: "A hidden photo cannot go in the gallery.",
  others_photos: "Other explorers have added their photos to this spot, so it stays on the map for them. You can still remove your own photos.",
  invalid_mate: "That's you!",
  not_mates: "You can tag your Malta Mates. For anyone else, send them an invite link.",
  too_many_tags: "That is as many people as one photo can have.",
  tag_gone: "This photo is gone, so its tag is too.",
  tag_expired: "This invite has run out. Ask for a new one.",
  already_tagged: "You're already tagged in this photo.",
  not_your_tag: "This tag is for someone else.",
  own_tag: "That's your own photo."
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
    this.mapSpots = signal([]);
    this.spotsAt = 0;
    this.faces = signal([]);
    this.rulesLoaded = false;
    this.ratingsAt = 0;
    this.quest = signal(null);
  }
  // ── Reads ──────────────────────────────────────────────────────────────────
  // Direct table read of xp_rules (public SELECT policy). A failed read is silent and retried on the next call.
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
  // ratingsAt is set before the call so parallel callers do not repeat it, and reset to 0 if it fails.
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
        reviews: (data["reviews"] ?? []).map((r) => this.toReview(r, slug)),
        foundBy: data["found_by"] ? this.toAuthor(data["found_by"]) : null
      };
    });
  }
  /** The Explorers feed; `mates`: only what my Malta Mates posted. */
  feed(before, mates = false) {
    return __async(this, null, function* () {
      const rows = yield this.call("community_feed", { p_limit: 30, p_before: before ?? null, p_mates: mates });
      return (rows ?? []).map((r) => this.toFeedItem(r));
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
        likes: Number(data["likes"] ?? 0),
        spots: (data["spots"] ?? []).map((r) => ({
          id: r["id"],
          thumbUrl: this.photoStore.thumbUrl(r["path"]),
          title: r["title"],
          pending: !!r["pending"],
          hidden: !!r["hidden"],
          likeCount: Number(r["like_count"] ?? 0),
          commentCount: Number(r["comment_count"] ?? 0),
          createdAt: r["created_at"]
        }))
      };
    });
  }
  /** Loads myVisits once per account; a different account (or none) starts from empty. */
  // myCommunity() also loads reviews, photos and spots, but only the visits are kept here.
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
      const stale = !!this.quest() && Date.parse(this.quest().weekStart + "T00:00:00Z") + 7 * 864e5 < Date.now();
      if (!force && !stale && this.questOwner === uid)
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
          together: !!d["together"],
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
        reviews: Number(data["reviews"] ?? 0),
        spots: (data["spots"] ?? []).map((r) => ({
          id: r["id"],
          thumbUrl: this.photoStore.thumbUrl(r["path"]),
          title: r["title"],
          likeCount: Number(r["like_count"] ?? 0)
        })),
        spotCount: Number(data["spot_count"] ?? 0),
        placesFound: Number(data["places_found"] ?? 0),
        mateStatus: data["mate_status"] ?? "none",
        mateCount: Number(data["mate_count"] ?? 0),
        topMates: (data["top_mates"] ?? []).map((a) => this.toAuthor(a)),
        togetherCount: Number(data["together_count"] ?? 0),
        exploredWith: (data["explored_with"] ?? []).map((a) => __spreadProps(__spreadValues({}, this.toAuthor(a)), { places: Number(a["places"] ?? 0) })),
        withMe: data["with_me"] ? {
          count: Number(data["with_me"]["count"] ?? 0),
          places: (data["with_me"]["places"] ?? []).map((p) => this.toTogetherPlace(p))
        } : null
      };
    });
  }
  // ── Explored together ──────────────────────────────────────────────────────
  /**
   * Tags who was there in a photo I just posted: my mates (each is asked, with a link) and, when
   * `invite`, an open link for someone who is not a mate or not on the map yet. Returns every tag
   * made, the invite last, so the caller can offer to send each link.
   */
  // Two RPCs in a row: if the invite call fails after the mates call worked, the error is thrown and the tags already made are not returned.
  tagPhoto(type, id, mates, invite) {
    return __async(this, null, function* () {
      const made = [];
      if (mates.length) {
        const r = yield this.call("tag_mates", { p_type: type, p_id: id, p_mates: mates });
        for (const t of r["tags"] ?? []) {
          made.push({ id: t["id"], token: t["token"], mate: this.toAuthor(t["mate"]) });
        }
        this.analytics.event("mates_tagged", { type, mates: made.length });
      }
      if (invite) {
        const r = yield this.call("invite_to_photo", { p_type: type, p_id: id });
        made.push({ id: null, token: r["token"], mate: null });
        this.analytics.event("tag_invite_made", { type });
      }
      return made;
    });
  }
  /** What a tag link shows; null when the link is wrong or its photo is gone. */
  togetherTag(token) {
    return __async(this, null, function* () {
      const r = yield this.call("together_tag", { p_token: token });
      if (!r)
        return null;
      const path = r["path"] ?? null;
      return {
        id: r["id"],
        tagger: this.toAuthor(r["tagger"]),
        code: r["code"] ?? null,
        tagged: r["tagged"] ? this.toAuthor(r["tagged"]) : null,
        state: r["state"],
        expired: !!r["expired"],
        kind: r["kind"],
        slug: r["slug"] ?? null,
        spotId: r["spot_id"] ?? null,
        title: r["title"],
        url: path ? this.photoUrl(path) : null,
        width: r["width"] ?? null,
        height: r["height"] ?? null,
        approved: !!r["approved"],
        with: this.toAuthors(r["with"]),
        mine: !!r["mine"],
        own: !!r["own"],
        xp: Number(r["xp"] ?? 0),
        reward: Number(r["reward"] ?? 0)
      };
    });
  }
  /** Yes (I was there with them) or no. A yes on an approved photo pays at once and shows the XP. */
  answerTag(token, yes) {
    return __async(this, null, function* () {
      const r = yield this.call("answer_tag", { p_token: token, p_yes: yes });
      if (yes && r["gained"] !== void 0)
        this.userData.applyXpResult(this.toXp(r), "Explored together");
      this.analytics.event("tag_answered", { yes, state: r["state"] });
      return { state: r["state"], newMate: !!r["new_mate"] };
    });
  }
  /** The tags waiting for my answer, newest first. */
  myTags() {
    return __async(this, null, function* () {
      const rows = yield this.call("my_tags", {});
      return (rows ?? []).map((t) => ({
        id: t["id"],
        token: t["token"],
        tagger: this.toAuthor(t["tagger"]),
        kind: t["kind"],
        slug: t["slug"] ?? null,
        spotId: t["spot_id"] ?? null,
        title: t["title"],
        thumbUrl: t["path"] ? this.photoStore.thumbUrl(t["path"]) : null,
        createdAt: t["created_at"]
      }));
    });
  }
  /** The link in a tag email: no more emails when a mate tags them, without signing in. */
  stopTagEmails(token) {
    return __async(this, null, function* () {
      yield this.call("stop_tag_emails", { p_token: token });
      this.analytics.event("tag_emails_stopped", {});
    });
  }
  /** The pairs who explored the most places together, this month or of all time. */
  topDuos(period, limit = 10) {
    return __async(this, null, function* () {
      const rows = yield this.call("top_duos", { p_period: period, p_limit: limit });
      return (rows ?? []).map((d) => ({
        rank: Number(d["rank"]),
        a: this.toAuthor(d["a"]),
        b: this.toAuthor(d["b"]),
        places: Number(d["places"] ?? 0)
      }));
    });
  }
  // ── Malta Mates ────────────────────────────────────────────────────────────
  myMates() {
    return __async(this, null, function* () {
      const r = yield this.call("my_mates", {});
      const list = (k) => (r?.[k] ?? []).map((a) => __spreadProps(__spreadValues({}, this.toAuthor(a)), { since: a["since"] }));
      return { mates: list("mates"), addedYou: list("added_you"), added: list("added") };
    });
  }
  /** Resolves where the two of you stand now: `mates` when they had already added you. */
  addMate(userId) {
    return __async(this, null, function* () {
      const r = yield this.call("add_mate", { p_user: userId });
      const status = r["status"];
      this.analytics.event("mate_added", { mutual: status === "mates" });
      return status;
    });
  }
  /** Removes a mate, or turns down someone who added me: no link either way afterwards. */
  removeMate(userId) {
    return __async(this, null, function* () {
      yield this.call("remove_mate", { p_user: userId });
      this.analytics.event("mate_removed", {});
    });
  }
  /** The most active explorers who have a photo, read once per visit (a sign-in prompt never waits on it). */
  // Reuses the all-time rankings (get_leaderboard, open to guests) and keeps the first five with a photo.
  loadFaces() {
    if (!isPlatformBrowser(this.platformId))
      return Promise.resolve();
    this.facesLoading ??= this.leaderboard("all").then((rows) => this.faces.set(rows.filter((r) => r.photoUrl).slice(0, FACES).map((r) => ({ uid: r.userId, displayName: r.displayName, photoURL: r.photoUrl })))).catch(() => {
      this.facesLoading = void 0;
    });
    return this.facesLoading;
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
      const { path, proof, width, height } = yield this.photoStore.uploadPhoto(file);
      try {
        const r = yield this.call("add_place_photo", {
          p_slug: slug,
          p_path: path,
          p_width: width,
          p_height: height,
          p_caption: caption,
          p_proof: proof
        });
        const pending = !!r["pending"];
        if (!pending)
          this.userData.applyXpResult(this.toXp(r), "Photo posted");
        this.analytics.event("photo_posted", { location_slug: slug, pending });
        return { id: r["id"], pending };
      } catch (e) {
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
        throw e;
      }
    });
  }
  // The database row goes first; the photo files are then deleted from the photo server and a failure there is ignored (an orphan file stays in storage).
  deletePost(type, id) {
    return __async(this, null, function* () {
      const r = yield this.call("delete_post", { p_type: type, p_id: id });
      const paths = r["paths"] ?? (r["path"] ? [r["path"]] : []);
      yield Promise.all(paths.map((path) => this.photoStore.request("DELETE", path).catch(() => void 0)));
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
  // The coordinates are the browser's own claim: the RPC cannot check them, so the on-site XP bonus can be claimed with made-up coordinates by calling the RPC directly.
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
  // ── Spots ──────────────────────────────────────────────────────────────────
  /** Reloaded when the account changes (a waiting spot is only its author's) or after `SPOTS_TTL`. */
  loadMapSpots(force = false) {
    return __async(this, null, function* () {
      if (!isPlatformBrowser(this.platformId))
        return;
      const uid = this.auth.user()?.id ?? null;
      if (!force && uid === this.spotsOwner && Date.now() - this.spotsAt < SPOTS_TTL)
        return;
      this.spotsOwner = uid;
      this.spotsAt = Date.now();
      try {
        const rows = yield this.call("map_spots", {});
        if ((this.auth.user()?.id ?? null) !== uid)
          return;
        this.mapSpots.set((rows ?? []).map((r) => this.toSpot(r)));
      } catch {
        this.spotsAt = 0;
      }
    });
  }
  /** A spot's page; null when it is gone, or waiting and not the caller's. */
  spot(id) {
    return __async(this, null, function* () {
      const r = yield this.call("spot_detail", { p_id: id });
      if (!r)
        return null;
      const near = r["near"];
      return __spreadProps(__spreadValues({}, this.toSpot(r)), {
        url: this.photoUrl(r["path"]),
        width: r["width"] ?? null,
        height: r["height"] ?? null,
        note: r["note"] ?? "",
        createdAt: r["created_at"],
        hidden: !!r["hidden"],
        liked: !!r["liked"],
        author: this.toAuthor(r["author"]),
        with: this.toAuthors(r["with"]),
        near: near ? { slug: near["slug"], title: near["title"], m: Number(near["m"] ?? 0) } : null,
        photos: (r["photos"] ?? []).map((f) => this.toSpotPhoto(f)),
        comments: (r["comments"] ?? []).map((c) => this.toComment(c))
      });
    });
  }
  /**
   * Adds a spot: the photo goes to the photo server, then the spot to the map. Resolves
   * `pending: true` when it waits for an admin (anyone but an admin): it pays once approved.
   */
  addSpot(file, at, name, note) {
    return __async(this, null, function* () {
      if (!this.auth.user())
        throw new CommunityError("unauthenticated", MESSAGES["unauthenticated"]);
      const { path, proof, width, height } = yield this.photoStore.uploadPhoto(file);
      try {
        const r = yield this.call("add_spot", {
          p_lat: at.lat,
          p_lon: at.lon,
          p_path: path,
          p_width: width,
          p_height: height,
          p_proof: proof,
          p_name: name.trim() || null,
          p_note: note.trim()
        });
        const pending = !!r["pending"];
        if (!pending)
          this.userData.applyXpResult(this.toXp(r), "Spot added");
        this.analytics.event("spot_added", { pending, named: !!name.trim(), with_note: !!note.trim() });
        void this.loadMapSpots(true);
        return { id: r["id"], pending };
      } catch (e) {
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
        throw e;
      }
    });
  }
  /**
   * Adds my photo to a spot that is already on the map, credited to me. Resolves `pending: true`
   * when it waits for an admin (anyone but an admin); it pays once approved, once per spot.
   */
  addSpotPhoto(spotId, file, caption) {
    return __async(this, null, function* () {
      if (!this.auth.user())
        throw new CommunityError("unauthenticated", MESSAGES["unauthenticated"]);
      const { path, proof, width, height } = yield this.photoStore.uploadPhoto(file);
      try {
        const r = yield this.call("add_spot_photo", {
          p_spot: spotId,
          p_path: path,
          p_width: width,
          p_height: height,
          p_proof: proof,
          p_caption: caption.trim()
        });
        const pending = !!r["pending"];
        if (!pending)
          this.userData.applyXpResult(this.toXp(r), "Photo added");
        this.analytics.event("spot_photo_added", { spot_id: spotId, pending });
        return { id: r["id"], pending };
      } catch (e) {
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
        throw e;
      }
    });
  }
  commentOnSpot(spotId, body) {
    return __async(this, null, function* () {
      const r = yield this.call("add_spot_comment", { p_spot: spotId, p_body: body });
      this.analytics.event("spot_comment", { spot_id: spotId });
      return this.toComment(r["comment"]);
    });
  }
  /** Removing a spot also takes it off the map at once. */
  deleteSpot(id) {
    return __async(this, null, function* () {
      yield this.deletePost("spot", id);
      this.mapSpots.update((list) => list.filter((s) => s.id !== id));
    });
  }
  // ── Moderation (admin) ─────────────────────────────────────────────────────
  adminQueue() {
    return __async(this, null, function* () {
      const rows = yield this.call("admin_community_queue", { p_limit: 100 });
      return (rows ?? []).map((r) => {
        const flags = { hidden: !!r["hidden"], reports: Number(r["reports"] ?? 0) };
        if (r["type"] === "comment") {
          return __spreadProps(__spreadValues({
            type: "comment"
          }, flags), {
            id: r["id"],
            spotId: r["spot_id"],
            body: r["body"] ?? "",
            title: r["title"] ?? "A spot",
            createdAt: r["created_at"],
            author: this.toAuthor(r["author"])
          });
        }
        if (r["type"] === "spot") {
          const nearSpot = r["near_spot"];
          const atPlace = r["at_place"];
          return __spreadProps(__spreadValues(__spreadValues({}, this.toFeedItem(r)), flags), {
            name: r["name"] ?? null,
            lat: Number(r["lat"]),
            lon: Number(r["lon"]),
            nearSpot: nearSpot ? { id: nearSpot["id"], title: nearSpot["title"], m: Number(nearSpot["m"] ?? 0) } : null,
            atPlace: atPlace ? { slug: atPlace["slug"], title: atPlace["title"], m: Number(atPlace["m"] ?? 0) } : null
          });
        }
        return __spreadValues(__spreadValues({}, this.toFeedItem(r)), flags);
      });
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
  /**
   * An admin's decision on a waiting spot. Approved: on everyone's map with its author's name, and
   * their XP (`name` names or renames it). Not approved: removed, the author told why, the files deleted.
   */
  adminReviewSpot(id, approve, note = "", name = "") {
    return __async(this, null, function* () {
      const r = yield this.call("admin_review_spot", { p_id: id, p_approve: approve, p_note: note, p_name: name.trim() || null });
      const path = r["path"];
      if (path)
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
      void this.loadMapSpots(true);
      return { title: r["title"] };
    });
  }
  /**
   * An admin's decision on a waiting photo of a spot. Approved: public, credited, its author paid
   * (once per spot) and told. Not approved: removed, its author told why, the files deleted.
   */
  adminReviewSpotPhoto(id, approve, note = "") {
    return __async(this, null, function* () {
      const r = yield this.call("admin_review_spot_photo", { p_id: id, p_approve: approve, p_note: note });
      const path = r["path"];
      if (path)
        yield this.photoStore.request("DELETE", path).catch(() => void 0);
    });
  }
  // ── Helpers ────────────────────────────────────────────────────────────────
  photoUrl(path) {
    return this.photoStore.url(path);
  }
  /** One RPC call; a refusal in the JSON (`{error}`) and a transport error both throw. */
  // The only error handling for all RPCs above: the real error object (permission, server fault, timeout) is dropped, never logged, and always shown as "check your connection".
  call(fn, args) {
    return __async(this, null, function* () {
      const { data, error, status } = yield supabase.rpc(fn, args);
      if (error) {
        if (status === 0)
          throw new CommunityError("network", "No connection. Check your connection and try again.");
        this.analytics.event("exception", { description: `${fn}: ${error.code || status}`, fatal: false });
        throw new CommunityError(error.code || "server", "That did not work on our side. Try again in a moment.");
      }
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
    return { slug: v["slug"], onsite: !!v["onsite"], verified: !!v["verified"], at: v["at"], together: !!v["together"] };
  }
  toAuthors(list) {
    return (list ?? []).map((a) => this.toAuthor(a));
  }
  toTogetherPlace(p) {
    const path = p["path"] ?? null;
    return {
      kind: p["kind"],
      slug: p["slug"] ?? null,
      spotId: p["spot_id"] ?? null,
      title: p["title"],
      thumbUrl: path ? this.photoStore.thumbUrl(path) : null
    };
  }
  toPhoto(r, slug) {
    const path = r["path"];
    return {
      id: r["id"],
      slug,
      path,
      url: this.photoUrl(path),
      thumbUrl: this.photoStore.thumbUrl(path),
      width: r["width"] ?? null,
      height: r["height"] ?? null,
      caption: r["caption"] ?? "",
      likeCount: Number(r["like_count"] ?? 0),
      createdAt: r["created_at"],
      liked: !!r["liked"],
      pending: !!r["pending"],
      featured: !!r["featured"],
      author: this.toAuthor(r["author"]),
      with: this.toAuthors(r["with"])
    };
  }
  toFeedItem(r) {
    const slug = r["slug"];
    if (r["type"] === "photo")
      return __spreadValues({ type: "photo" }, this.toPhoto(r, slug));
    if (r["type"] === "spot") {
      const spot = __spreadProps(__spreadValues({}, this.toPhoto(r, slug)), { title: r["title"], commentCount: Number(r["comment_count"] ?? 0) });
      return __spreadValues({ type: "spot" }, spot);
    }
    if (r["type"] === "spot_photo") {
      const photo = __spreadProps(__spreadValues({}, this.toPhoto(r, slug)), { spotId: r["spot_id"], title: r["title"] });
      return __spreadValues({ type: "spot_photo" }, photo);
    }
    return __spreadValues({ type: "review" }, this.toReview(r, slug));
  }
  toSpot(r) {
    const path = r["path"];
    return {
      id: r["id"],
      lat: Number(r["lat"]),
      lon: Number(r["lon"]),
      path,
      thumbUrl: this.photoStore.thumbUrl(path),
      name: r["name"] ?? null,
      title: r["title"],
      nearSlug: r["near_slug"] ?? null,
      likeCount: Number(r["like_count"] ?? 0),
      pending: !!r["pending"],
      mine: !!r["mine"]
    };
  }
  toSpotPhoto(f) {
    const path = f["path"];
    return {
      id: f["id"],
      url: this.photoUrl(path),
      thumbUrl: this.photoStore.thumbUrl(path),
      width: f["width"] ?? null,
      height: f["height"] ?? null,
      caption: f["caption"] ?? "",
      createdAt: f["created_at"],
      pending: !!f["pending"],
      mine: !!f["mine"],
      author: this.toAuthor(f["author"]),
      with: this.toAuthors(f["with"])
    };
  }
  toComment(c) {
    return {
      id: c["id"],
      body: c["body"] ?? "",
      createdAt: c["created_at"],
      mine: !!c["mine"],
      author: this.toAuthor(c["author"])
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
//# sourceMappingURL=chunk-TBXXK66S.js.map
