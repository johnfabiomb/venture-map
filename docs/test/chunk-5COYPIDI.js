import {
  ToastService
} from "./chunk-RVN4MWYM.js";
import {
  subscribeToChanges
} from "./chunk-VJLTKUL7.js";
import {
  CATCH_UP_MS,
  CLOCK_TICK_MS,
  MAC_ONLINE_MS,
  MAIN_CHAT_PARAM,
  PAO_PANEL_PATH,
  POLL_MS,
  RELOAD_JOB,
  RELOAD_WAIT_MS
} from "./chunk-2SL27FRV.js";
import {
  BookingsAuthService
} from "./chunk-NVNXUO5H.js";
import {
  Router
} from "./chunk-B2FSYYRL.js";
import {
  bookingsDb
} from "./chunk-756Q34RN.js";
import {
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnamespaceSVG,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex
} from "./chunk-V6RNGEAB.js";
import {
  __async,
  __spreadProps,
  __spreadValues,
  __yieldStar
} from "./chunk-2SLMQRIO.js";

// src/app/pao-panel/pao-panel.text.ts
var segmenter = typeof Intl !== "undefined" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function* characters(text) {
  if (segmenter) {
    for (const part of segmenter.segment(text))
      yield part.segment;
  } else {
    yield* __yieldStar(text);
  }
}
function graphemeCount(text) {
  let n = 0;
  for (const part of characters(text)) {
    void part;
    n++;
  }
  return n;
}
function firstGrapheme(text) {
  for (const part of characters(text))
    return part;
  return "";
}
function clipGraphemes(text, max, ellipsis = "\u2026") {
  const keep = ellipsis ? Math.max(0, max - 1) : Math.max(0, max);
  const head = [];
  let n = 0;
  for (const part of characters(text)) {
    if (n === max)
      return `${head.slice(0, keep).join("").trimEnd()}${ellipsis}`;
    head.push(part);
    n++;
  }
  return text;
}
function codePointCount(text) {
  let n = 0;
  for (const point of text) {
    void point;
    n++;
  }
  return n;
}

// src/app/pao-panel/pao-panel.format.ts
var LOCALE = "es-CO";
var DAY_MS = 24 * 60 * 60 * 1e3;
var numberFormat = new Intl.NumberFormat(LOCALE);
var monthShort = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" });
var clockFormat = new Intl.DateTimeFormat(LOCALE, { hour: "2-digit", minute: "2-digit", hour12: false });
function toMs(value) {
  if (typeof value !== "string")
    return null;
  const t = Date.parse(value.replace(/^(\d{4}-\d{2}-\d{2}) (?=\d{2}:\d{2})/, "$1T"));
  return Number.isNaN(t) ? null : t;
}
function clock(ms) {
  return clockFormat.format(ms);
}
function startOfDay(ms) {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
function daysBetween(ms, now) {
  return Math.round((startOfDay(now) - startOfDay(ms)) / DAY_MS);
}
function relativeTime(ms, now) {
  if (ms === null)
    return "";
  const diff = now - ms;
  if (diff < 45e3)
    return "ahora mismo";
  const minutes = Math.round(diff / 6e4);
  if (minutes < 60)
    return `hace ${minutes} min`;
  const days = daysBetween(ms, now);
  if (days === 0)
    return `hace ${Math.round(diff / 36e5)} h`;
  return dayTime(ms, now);
}
function dayTime(ms, now) {
  if (ms === null)
    return "";
  const days = daysBetween(ms, now);
  const time = clock(ms);
  if (days === 0)
    return `hoy ${time}`;
  if (days === 1)
    return `ayer ${time}`;
  if (days === -1)
    return `ma\xF1ana ${time}`;
  return `${monthShort.format(ms).replace(".", "")} ${time}`;
}
function shortDate(ms) {
  return ms === null ? "" : monthShort.format(ms).replace(".", "");
}
function num(value) {
  return typeof value === "number" && Number.isFinite(value) ? numberFormat.format(value) : "0";
}
function localDay(day) {
  if (typeof day !== "string")
    return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(day);
  if (!m)
    return toMs(day);
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
}
function safeUrl(value) {
  if (typeof value !== "string")
    return null;
  const url = value.trim();
  return /^https?:\/\/[^\s]+$/i.test(url) ? url : null;
}
function plainText(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, " ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`#>]+/g, "").replace(/^\s*(?:[-•]|\d+[.)])\s+/gm, "").replace(/\s+/g, " ").trim();
}
function clip(text, max) {
  return clipGraphemes(text, max);
}

// src/app/pao-panel/pao-comments.util.ts
var STATE_CHIPS = {
  generating: { label: "Generando opciones", tone: "wait", pulse: true },
  ready: { label: "Por aprobar", tone: "attention", pulse: false },
  queued: { label: "En cola", tone: "progress", pulse: false },
  sending: { label: "Publicando", tone: "progress", pulse: true },
  failed: { label: "Fall\xF3", tone: "danger", pulse: false },
  self: { label: "La respondes t\xFA", tone: "wait", pulse: false },
  personal: { label: "Para ti", tone: "attention", pulse: false },
  answered_elsewhere: { label: "Ya ten\xEDa respuesta", tone: "warning", pulse: false }
};
var HISTORY_CHIPS = {
  published: { label: "Publicado", tone: "success", pulse: false },
  answered: { label: "Ya respondido", tone: "info", pulse: false },
  skipped: { label: "Sin responder", tone: "muted", pulse: false },
  done: { label: "Listo", tone: "muted", pulse: false }
};
function chipFor(state) {
  return STATE_CHIPS[state];
}
function historyChip(h) {
  if (h.state)
    return HISTORY_CHIPS[h.state];
  return h.final?.trim() ? HISTORY_CHIPS.published : null;
}
function baseState(c) {
  if (c.state)
    return c.state;
  switch (c.kind) {
    case "personal":
      return "personal";
    case "answered_elsewhere":
      return "answered_elsewhere";
    case "error":
      return "failed";
    default:
      return "ready";
  }
}
var PUBLISH_KINDS = ["comment_approve", "comment_force"];
var OPEN_STATES = ["ready", "personal", "answered_elsewhere", "failed", "generating", "self"];
function effectiveState(base, last, snapshotAt) {
  if (!last || base === "sending")
    return base;
  const publishing = PUBLISH_KINDS.includes(last.kind);
  if (last.status === "new")
    return publishing ? "sending" : "queued";
  const doneAt = toMs(last.done_at);
  const snapshotIsOlder = doneAt !== null && (snapshotAt === null || snapshotAt < doneAt);
  if (!snapshotIsOlder || !OPEN_STATES.includes(base))
    return base;
  if (last.status === "done")
    return publishing ? "sending" : "queued";
  return base === "ready" || base === "personal" || base === "answered_elsewhere" ? "failed" : base;
}
function needsPerson(state) {
  return state === "ready" || state === "personal" || state === "answered_elsewhere" || state === "failed";
}
function isEditable(state) {
  return needsPerson(state);
}
function isLocked(state) {
  return state === "queued" || state === "sending";
}
function rank(state) {
  switch (state) {
    case "personal":
    case "failed":
    case "answered_elsewhere":
      return 0;
    case "ready":
    case "generating":
      return 1;
    default:
      return 2;
  }
}
function sortTime(c) {
  return toMs(c.commented_at) ?? toMs(c.seen_at) ?? 0;
}
function buildCommentCards(pending, latestFor, snapshotAt) {
  return pending.map((comment) => {
    const command = latestFor(comment.id);
    return { comment, command, state: effectiveState(baseState(comment), command, snapshotAt) };
  }).sort((a, b) => rank(a.state) - rank(b.state) || sortTime(b.comment) - sortTime(a.comment));
}
var PLATFORM_NAMES = { instagram: "Instagram", facebook: "Facebook" };
function platformName(platform) {
  return platform ? PLATFORM_NAMES[platform] : "";
}
function commentLink(c) {
  const direct = safeUrl(c.comment_link);
  if (direct)
    return { url: direct, label: "Ver comentario" };
  const suite = safeUrl(c.bs_link);
  return suite ? { url: suite, label: "Ver en Business Suite" } : null;
}
function authorLabel(author, platform) {
  const name = (author ?? "").trim().replace(/^@+/, "");
  if (!name)
    return "Alguien";
  return platform === "facebook" || /\s/.test(name) ? name : `@${name}`;
}
var AGO_UNITS = [
  { match: /^(?:s|seg)$/, one: "s", many: "s" },
  { match: /^(?:m|min)$/, one: "min", many: "min" },
  { match: /^(?:h|hr|hrs)$/, one: "h", many: "h" },
  { match: /^d$/, one: "d", many: "d" },
  { match: /^(?:w|sem)$/, one: "sem", many: "sem" },
  { match: /^(?:mo|mes|meses)$/, one: "mes", many: "meses" },
  { match: /^(?:y|a|año|años)$/, one: "a\xF1o", many: "a\xF1os" }
];
function agoLabel(ago) {
  const text = (ago ?? "").trim().toLowerCase();
  if (!text)
    return "";
  const m = /^(\d+)\s*([a-zñ]+)\.?$/.exec(text);
  const unit = m ? AGO_UNITS.find((u) => u.match.test(m[2])) : void 0;
  if (!m || !unit)
    return (ago ?? "").trim();
  return `hace ${m[1]} ${Number(m[1]) === 1 ? unit.one : unit.many}`;
}
function writtenLabel(c, now) {
  const at = toMs(c.commented_at);
  if (c.commented_exact && at !== null)
    return { text: dayTime(at, now), seen: false };
  const ago = agoLabel(c.ago);
  if (ago)
    return { text: ago, seen: false };
  if (at !== null)
    return { text: dayTime(at, now), seen: false };
  const seen = toMs(c.seen_at);
  return seen === null ? null : { text: `visto ${relativeTime(seen, now)}`, seen: true };
}

// src/app/pao-panel/pao-chat.util.ts
var CLOCK_SLACK_MS = 2 * 60 * 1e3;
function definitions(data) {
  const chats = data?.chats ?? [];
  const mainMirror = chats.find((c) => c.main === true) ?? null;
  const defs = [{
    param: MAIN_CHAT_PARAM,
    chatId: null,
    mirrorId: mainMirror?.id ?? null,
    name: mainMirror?.name?.trim() || "Chat con Claude",
    isMain: true,
    mirror: mainMirror?.messages ?? [],
    updatedAt: toMs(mainMirror?.updated_at)
  }];
  for (const c of chats) {
    if (c === mainMirror)
      continue;
    defs.push({
      param: c.id,
      chatId: c.id,
      mirrorId: c.id,
      name: c.name?.trim() || "Chat sin nombre",
      isMain: false,
      mirror: c.messages,
      updatedAt: toMs(c.updated_at)
    });
  }
  return defs;
}
function normalize(text) {
  return text.replace(/\s+/g, " ").trim().toLowerCase();
}
function isMirrored(pm, mirror) {
  const role = pm.author === "user" ? "user" : "assistant";
  const created = toMs(pm.created_at);
  const key = clipGraphemes(normalize(pm.text), 120, "");
  if (!key)
    return false;
  return mirror.some((m) => {
    if (m.role !== role)
      return false;
    const at = toMs(m.at);
    if (at !== null && created !== null && at < created - CLOCK_SLACK_MS)
      return false;
    const text = normalize(m.text);
    return key.length < 12 ? text === key : text.includes(key);
  });
}
function precedesMirror(pm, mirror) {
  const created = toMs(pm.created_at);
  if (created === null)
    return false;
  const times = mirror.map((m) => toMs(m.at)).filter((t) => t !== null);
  return times.length > 0 && created < Math.min(...times) - CLOCK_SLACK_MS;
}
function belongsTo(pm, def) {
  return def.mirrorId !== null && pm.chat_id === def.mirrorId || def.isMain && pm.chat_id === null;
}
function threadFor(def, messages, userId) {
  const items = [];
  let carry = null;
  def.mirror.forEach((m, index) => {
    const at = toMs(m.at) ?? carry;
    carry = at;
    items.push({
      key: `m${index}`,
      side: m.role === "user" ? "user" : "claude",
      text: m.text,
      at,
      label: null,
      mine: false,
      status: null,
      quote: null,
      source: "mirror"
    });
  });
  const panel = messages.filter((pm) => pm.author !== "system" && belongsTo(pm, def));
  const byId = new Map(panel.map((pm) => [pm.id, pm]));
  for (const pm of panel) {
    if (isMirrored(pm, def.mirror) || precedesMirror(pm, def.mirror))
      continue;
    const isUser = pm.author === "user";
    const replied = pm.reply_to ? byId.get(pm.reply_to) : void 0;
    items.push({
      key: `p${pm.id}`,
      side: isUser ? "user" : "claude",
      text: pm.text,
      at: toMs(pm.created_at),
      label: isUser ? pm.user_label ?? "Alguien" : "Claude",
      mine: isUser && userId !== null && pm.user_id === userId,
      status: isUser ? pm.status : null,
      quote: replied ? clip(plainText(replied.text), 70) : null,
      source: "panel"
    });
  }
  return items.sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
}
function summarize(def, items, read) {
  const last = items[items.length - 1];
  const readAt = read[def.param];
  const unread = readAt !== void 0 && items.some((i) => i.side === "claude" && (i.at ?? 0) > readAt);
  const who = last ? last.side === "user" ? "T\xFA: " : "" : "";
  return {
    param: def.param,
    chatId: def.chatId,
    name: def.name,
    preview: last ? `${who}${clip(plainText(last.text), 90)}` : "Escribe el primer mensaje",
    at: last?.at ?? def.updatedAt,
    unread,
    isMain: def.isMain
  };
}
function buildChatSummaries(data, messages, read, userId) {
  const all = definitions(data).map((def) => summarize(def, threadFor(def, messages, userId), read));
  const [main, ...rest] = all;
  return [main, ...rest.sort((a, b) => (b.at ?? 0) - (a.at ?? 0))];
}
function buildThread(param, data, messages, read, userId) {
  const def = definitions(data).find((d) => d.param === param);
  if (!def)
    return null;
  const items = threadFor(def, messages, userId);
  return { summary: summarize(def, items, read), items };
}

// src/app/pao-panel/pao-panel.health.ts
function item(id, label, level, detail, reviewText, stale) {
  return { id, label, level, detail, reviewText, stale };
}
function macItem(i) {
  const label = "Mac encendido y conectado";
  if (i.lastSeen === null) {
    return item("mac", label, "bad", "El Mac todav\xEDa no ha enviado datos. Tus \xF3rdenes quedan en fila.", "El Mac no ha enviado datos al panel todav\xEDa. Revisa por qu\xE9.", false);
  }
  if (!i.macOnline) {
    const since = clock(i.lastSeen);
    return item("mac", label, "bad", `El Mac no responde desde ${since}: puede estar apagado, dormido o sin internet. Tus \xF3rdenes quedan en fila.`, `El Mac no responde desde las ${since}. Cuando vuelva, revisa por qu\xE9 se desconect\xF3.`, false);
  }
  return item("mac", label, "ok", `\xDAltima se\xF1al ${relativeTime(i.lastSeen, i.now)}.`, null, false);
}
function claudeItem(state, i, stale) {
  const label = "Claude responde";
  const h = state.health ?? {};
  const at = toMs(h.claude_ok_at);
  if (h.satura_running === false) {
    return item("claude", label, "bad", "Satura no est\xE1 abierto en el Mac, as\xED que Claude no puede trabajar.", "Satura no est\xE1 abierto en el Mac. \xC1brelo y revisa que todo siga funcionando.", stale);
  }
  if (h.claude_ok === false) {
    const when = at !== null ? ` La \xFAltima vez que respondi\xF3 fue ${dayTime(at, i.now)}.` : "";
    return item("claude", label, "bad", `Claude no respondi\xF3 en la \xFAltima prueba.${when}`, "Claude no respondi\xF3 en la \xFAltima prueba de salud. Revisa qu\xE9 pas\xF3.", stale);
  }
  if (h.claude_ok === true) {
    return item("claude", label, "ok", at !== null ? `\xDAltima respuesta ${dayTime(at, i.now)}.` : "Responde bien.", null, stale);
  }
  return item("claude", label, "unknown", "Todav\xEDa no hay una prueba reciente.", null, stale);
}
function facebookItem(state, stale) {
  const label = "Sesi\xF3n de Facebook abierta";
  const signedIn = state.health?.facebook_signed_in;
  if (signedIn === true)
    return item("facebook", label, "ok", "La sesi\xF3n est\xE1 abierta.", null, stale);
  if (signedIn === false) {
    return item("facebook", label, "bad", "La sesi\xF3n de Facebook se cerr\xF3. Hay que volver a entrar desde el Mac.", "La sesi\xF3n de Facebook se cerr\xF3. Dime qu\xE9 tengo que hacer para volver a entrar.", stale);
  }
  return item("facebook", label, "unknown", "Todav\xEDa no se ha verificado.", null, stale);
}
function metaItem(state, stale) {
  const label = "Sin advertencias de Meta";
  const warning = state.health?.warning;
  if (typeof warning === "string" && warning.trim() !== "") {
    return item("meta", label, "warn", warning.trim(), `Meta mostr\xF3 esta advertencia: "${warning.trim()}". Revisa si hay que hacer algo.`, stale);
  }
  return item("meta", label, "ok", "Meta no ha mostrado advertencias.", null, stale);
}
function jobsItem(state, i, stale) {
  const label = "Trabajos sin fallas";
  const failedJobs = (state.jobs ?? []).filter((j) => j.state === "failed");
  const errors = state.health?.errors ?? [];
  if (failedJobs.length === 0 && errors.length === 0) {
    return item("jobs", label, "ok", "Ning\xFAn trabajo tiene fallas.", null, stale);
  }
  const lines = [];
  for (const e of errors.slice(0, 3)) {
    const at = toMs(e.at);
    lines.push(`${e.job ? `${e.job}: ` : ""}${e.text}${at !== null ? ` (${dayTime(at, i.now)})` : ""}`);
  }
  if (lines.length === 0) {
    lines.push(`Fallaron: ${failedJobs.map((j) => j.name ?? j.id).join(", ")}.`);
  }
  const detail = lines.join(" ");
  return item("jobs", label, "bad", detail, `Hay trabajos con fallas: ${detail} Rev\xEDsalos por favor.`, stale);
}
var CHECK_FRESH_MS = 5 * 60 * 1e3;
function checkItems(checks, i, stale) {
  const items = checks.map((c) => {
    if (c.id === "mac" && !i.macOnline)
      return macItem(i);
    const at = toMs(c.at);
    const given = c.detail?.trim() ?? "";
    let detail = given || (c.ok ? "" : "Hay un problema.");
    if (c.id === "mac" && i.lastSeen !== null)
      detail = `${detail ? `${detail} ` : ""}\xDAltima se\xF1al ${relativeTime(i.lastSeen, i.now)}.`;
    else if (at !== null && i.now - at > CHECK_FRESH_MS)
      detail = `${detail ? `${detail} ` : ""}Comprobado ${relativeTime(at, i.now)}.`;
    return item(`check-${c.id}`, c.label, c.ok ? "ok" : "bad", detail, c.ok ? null : `Fall\xF3 esta revisi\xF3n: ${c.label}. ${detail} Rev\xEDsala por favor.`, stale && c.id !== "mac");
  });
  return checks.some((c) => c.id === "mac") ? items : [macItem(i), ...items];
}
function derivedItems(state, i, stale) {
  const items = [macItem(i)];
  if (state.health)
    items.push(claudeItem(state, i, stale), facebookItem(state, stale), metaItem(state, stale));
  items.push(jobsItem(state, i, stale));
  return items;
}
function buildHealthItems(i) {
  if (!i.state)
    return [macItem(i)];
  const stale = !i.macOnline;
  const checks = i.state.health?.checks ?? [];
  return checks.length > 0 ? checkItems(checks, i, stale) : derivedItems(i.state, i, stale);
}
function overallLevel(items) {
  if (items.some((x) => x.level === "bad"))
    return "bad";
  if (items.some((x) => x.level === "warn"))
    return "warn";
  if (items.every((x) => x.level === "unknown"))
    return "unknown";
  return "ok";
}

// src/app/pao-panel/pao-panel.parse.ts
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function cast(value) {
  return value;
}
function records(value) {
  return Array.isArray(value) ? value.filter(isRecord) : [];
}
function hasId(r) {
  return typeof r["id"] === "string" && r["id"] !== "";
}
function withId(value) {
  return records(value).filter(hasId).map((r) => cast(r));
}
function strings(value) {
  return Array.isArray(value) ? value.filter((s) => typeof s === "string" && s.trim() !== "") : [];
}
var COMMENT_STATES = ["generating", "ready", "queued", "sending", "failed", "self", "personal", "answered_elsewhere"];
var COMMENT_KINDS = ["reply", "personal", "answered_elsewhere", "error", "skip"];
var HISTORY_STATES = ["published", "answered", "skipped", "done"];
var PLATFORMS = ["instagram", "facebook"];
function str(value) {
  return typeof value === "string" ? value : void 0;
}
function oneOf(value, allowed) {
  return typeof value === "string" && allowed.includes(value) ? value : void 0;
}
function parsePending(r) {
  return {
    id: cast(r["id"]),
    platform: oneOf(r["platform"], PLATFORMS),
    post_caption: str(r["post_caption"]),
    post_link: str(r["post_link"]),
    profile_link: str(r["profile_link"]) ?? null,
    comment_link: str(r["comment_link"]) ?? null,
    bs_link: str(r["bs_link"]) ?? null,
    author: str(r["author"]),
    text: str(r["text"]),
    thread: strings(r["thread"]),
    in_thread: r["in_thread"] === true,
    why: str(r["why"]),
    option1: str(r["option1"]),
    option2: str(r["option2"]),
    seen_at: str(r["seen_at"]),
    commented_at: str(r["commented_at"]) ?? null,
    commented_exact: r["commented_exact"] === true,
    ago: str(r["ago"]),
    state: oneOf(r["state"], COMMENT_STATES),
    kind: oneOf(r["kind"], COMMENT_KINDS),
    note: str(r["note"]),
    has_shot: r["has_shot"] === true,
    shot_at: str(r["shot_at"]) ?? null
  };
}
function parseHistory(r) {
  return {
    id: cast(r["id"]),
    platform: oneOf(r["platform"], PLATFORMS),
    post_caption: str(r["post_caption"]),
    post_link: str(r["post_link"]),
    profile_link: str(r["profile_link"]) ?? null,
    author: str(r["author"]),
    text: str(r["text"]),
    final: str(r["final"]),
    done_at: str(r["done_at"]) ?? null,
    state: oneOf(r["state"], HISTORY_STATES)
  };
}
function parseInvites(value) {
  if (!isRecord(value))
    return void 0;
  const invites = cast(__spreadValues({}, value));
  invites.by_day = records(value["by_day"]).filter((r) => typeof r["day"] === "string" && typeof r["n"] === "number").map((r) => cast(r));
  if (!isRecord(value["last_sitting"]))
    invites.last_sitting = null;
  return invites;
}
function parseStats(value) {
  if (!isRecord(value))
    return void 0;
  const stats = cast(__spreadValues({}, value));
  if (!isRecord(value["followers"]))
    delete stats.followers;
  stats.followers_by_day = records(value["followers_by_day"]).filter((r) => typeof r["day"] === "string").map((r) => cast(r));
  stats.posts = records(value["posts"]).map((r) => cast(r));
  return stats;
}
function parseHealth(value) {
  if (!isRecord(value))
    return void 0;
  const health = cast(__spreadValues({}, value));
  health.checks = records(value["checks"]).filter((r) => typeof r["id"] === "string" && typeof r["label"] === "string" && typeof r["ok"] === "boolean").map((r) => cast(r));
  health.errors = records(value["errors"]).filter((r) => typeof r["text"] === "string").map((r) => cast(r));
  return health;
}
function parseStateData(raw) {
  if (!isRecord(raw))
    return {};
  const out = {};
  if (typeof raw["generated_at"] === "string")
    out.generated_at = raw["generated_at"];
  if (typeof raw["stop_all"] === "boolean")
    out.stop_all = raw["stop_all"];
  const comments = raw["comments"];
  if (isRecord(comments)) {
    out.comments = {
      pending: records(comments["pending"]).filter(hasId).map(parsePending),
      history: records(comments["history"]).filter(hasId).map(parseHistory)
    };
  }
  if (raw["jobs"] !== void 0)
    out.jobs = withId(raw["jobs"]);
  const invites = parseInvites(raw["invites"]);
  if (invites)
    out.invites = invites;
  const stats = parseStats(raw["stats"]);
  if (stats)
    out.stats = stats;
  if (raw["ideas"] !== void 0)
    out.ideas = withId(raw["ideas"]);
  if (raw["alerts"] !== void 0) {
    out.alerts = records(raw["alerts"]).filter((r) => typeof r["text"] === "string").map((r) => cast(r));
  }
  if (raw["learned"] !== void 0)
    out.learned = strings(raw["learned"]);
  const health = parseHealth(raw["health"]);
  if (health)
    out.health = health;
  return out;
}
function parseMirrorMessages(value) {
  return records(value).filter((r) => (r["role"] === "user" || r["role"] === "assistant") && typeof r["text"] === "string").map((r) => cast(r));
}
function parseChatsData(raw) {
  if (!isRecord(raw))
    return { chats: [] };
  const chats = withId(raw["chats"]).map((c) => __spreadProps(__spreadValues({}, c), { messages: parseMirrorMessages(c.messages) }));
  const out = { chats };
  if (typeof raw["generated_at"] === "string")
    out.generated_at = raw["generated_at"];
  return out;
}
function parseShot(raw) {
  if (!isRecord(raw))
    return null;
  const image = raw["image"];
  if (typeof image !== "string" || !/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(image))
    return null;
  return { image, taken_at: typeof raw["taken_at"] === "string" ? raw["taken_at"] : void 0 };
}

// src/app/pao-panel/pao-panel.storage.ts
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}

// src/app/pao-panel/pao-panel.service.ts
function familyOf(kind) {
  switch (kind) {
    case "comment_approve":
    case "comment_skip":
    case "comment_force":
    case "comment_self":
    case "comment_reopen":
      return "comment";
    case "comment_edit":
      return "comment_edit";
    case "job_pause":
    case "job_resume":
    case "job_run":
      return "job";
    case "idea_feedback":
      return "idea";
    case "stop_all":
    case "resume_all":
      return "stop";
    case "chat_new":
      return "chat_new";
    case "refresh":
      return "refresh";
    default:
      return "other";
  }
}
var SHOTS_KEPT = 6;
function sentence(text) {
  const t = text.trim();
  const first = firstGrapheme(t);
  return `${first.toUpperCase()}${t.slice(first.length)}`;
}
var READ_KEY = "pao.panel.chatRead";
var DISMISSED_KEY = "pao.panel.alertsDismissed";
var DISMISSED_MAX = 100;
var RECENT_NEW_CHAT_MS = 30 * 60 * 1e3;
function alertKey(a) {
  return `${a.at ?? ""}|${a.text}`;
}
var PaoPanelService = class _PaoPanelService {
  constructor() {
    this.auth = inject(BookingsAuthService);
    this.toast = inject(ToastService);
    this.router = inject(Router);
    this.destroyRef = inject(DestroyRef);
    this.access = signal("checking");
    this.accessError = signal(null);
    this.userId = signal(null);
    this.userEmail = signal(null);
    this.userName = signal(null);
    this.userLabel = computed(() => this.userName() ?? this.userEmail()?.split("@")[0] ?? "Yo");
    this.state = signal(null);
    this.stateStamp = signal(null);
    this.chats = signal(null);
    this.commands = signal([]);
    this.messages = signal([]);
    this.loaded = signal(false);
    this.syncError = signal(null);
    this.now = signal(Date.now());
    this.lastSeen = computed(() => toMs(this.state()?.generated_at) ?? toMs(this.stateStamp()));
    this.macOnline = computed(() => {
      const seen = this.lastSeen();
      return seen !== null && this.now() - seen < MAC_ONLINE_MS;
    });
    this.stopAll = computed(() => this.state()?.stop_all === true);
    this.healthItems = computed(() => buildHealthItems({
      state: this.state(),
      lastSeen: this.lastSeen(),
      macOnline: this.macOnline(),
      now: this.now()
    }));
    this.healthLevel = computed(() => overallLevel(this.healthItems()));
    this.commentCards = computed(() => buildCommentCards(this.state()?.comments?.pending ?? [], (id) => this.latestCommand("comment", id), toMs(this.stateStamp())));
    this.commentsToApprove = computed(() => this.commentCards().filter((c) => needsPerson(c.state)).length);
    this.latest = computed(() => {
      const map = /* @__PURE__ */ new Map();
      for (const c of this.commands()) {
        const key = `${familyOf(c.kind)}:${c.target ?? ""}`;
        const prev = map.get(key);
        if (!prev || (toMs(c.created_at) ?? 0) > (toMs(prev.created_at) ?? 0))
          map.set(key, c);
      }
      return map;
    });
    this.stopState = computed(() => {
      const c = this.latest().get("stop:");
      if (!c || c.status !== "new")
        return "idle";
      return c.kind === "stop_all" ? "stopping" : "resuming";
    });
    this.newChatCommands = computed(() => this.commands().filter((c) => c.kind === "chat_new" && this.now() - (toMs(c.created_at) ?? 0) < RECENT_NEW_CHAT_MS && (c.status === "new" || c.status === "failed")));
    this.chatRead = signal(loadJson(READ_KEY, {}));
    this.chatSummaries = computed(() => buildChatSummaries(this.chats(), this.messages(), this.chatRead(), this.userId()));
    this.chatUnreadCount = computed(() => this.chatSummaries().filter((c) => c.unread).length);
    this.drafts = signal({});
    this.dismissed = signal(loadJson(DISMISSED_KEY, []));
    this.alerts = computed(() => {
      const gone = new Set(this.dismissed());
      return (this.state()?.alerts ?? []).filter((a) => !gone.has(alertKey(a)));
    });
    this.handles = [];
    this.pollTimer = null;
    this.clockTimer = null;
    this.verifying = null;
    this.verifiedFor = null;
    this.snapshotSeq = 0;
    this.commandSeq = 0;
    this.messageSeq = 0;
    this.appliedStamp = /* @__PURE__ */ new Map();
    this.catchUpTimer = null;
    this.waits = /* @__PURE__ */ new Set();
    this.shots = /* @__PURE__ */ new Map();
    this.reloadingNow = signal(/* @__PURE__ */ new Set());
    this.onVisible = () => {
      if (document.visibilityState === "visible")
        void this.refreshAll();
    };
    void this.auth.initialize();
    effect(() => {
      const state = this.auth.state();
      untracked(() => {
        void this.onAuthState(state);
      });
    });
    this.destroyRef.onDestroy(() => this.stopLive());
  }
  // ═══ Access ═══════════════════════════════════════════════════════════════════
  onAuthState(state) {
    return __async(this, null, function* () {
      if (state === "loading") {
        if (this.access() !== "granted")
          this.access.set("checking");
        return;
      }
      if (state === "signed-out") {
        this.reset();
        this.access.set("signed-out");
        return;
      }
      yield this.verifyMembership();
    });
  }
  /** Ask again after an error ("No se pudo comprobar el acceso"). */
  retryAccess() {
    this.verifiedFor = null;
    this.access.set("checking");
    void this.verifyMembership();
  }
  signOut() {
    return this.auth.signOut();
  }
  verifyMembership() {
    this.verifying ??= this.doVerifyMembership().finally(() => {
      this.verifying = null;
    });
    return this.verifying;
  }
  doVerifyMembership() {
    return __async(this, null, function* () {
      const { data: { session } } = yield bookingsDb.auth.getSession();
      const user = session?.user;
      if (!user) {
        this.reset();
        this.access.set("signed-out");
        return;
      }
      if (this.verifiedFor === user.id && this.access() === "granted")
        return;
      const meta = user.user_metadata ?? {};
      const name = [meta["full_name"], meta["name"]].find((v) => typeof v === "string" && v.trim() !== "");
      this.userId.set(user.id);
      this.userEmail.set(user.email ?? null);
      this.userName.set(name?.trim() ?? null);
      const { data, error } = yield bookingsDb.from("pao_panel_users").select("user_id").eq("user_id", user.id).maybeSingle();
      if (error) {
        this.accessError.set(error.message);
        this.access.set("error");
        return;
      }
      if (!data) {
        this.access.set("denied");
        return;
      }
      this.accessError.set(null);
      this.verifiedFor = user.id;
      this.access.set("granted");
      yield this.startLive(user.id);
    });
  }
  reset() {
    this.stopLive();
    this.verifiedFor = null;
    this.userId.set(null);
    this.userEmail.set(null);
    this.userName.set(null);
    this.state.set(null);
    this.stateStamp.set(null);
    this.chats.set(null);
    this.commands.set([]);
    this.messages.set([]);
    this.loaded.set(false);
    this.syncError.set(null);
    this.appliedStamp.clear();
    this.shots.clear();
  }
  // ═══ Live data ═════════════════════════════════════════════════════════════════
  startLive(uid) {
    return __async(this, null, function* () {
      this.stopLive();
      this.handles = [
        // Only the two rows the panel follows: the captures are big and are read on demand.
        subscribeToChanges("pao-snapshot", [{ table: "pao_snapshot", filter: "id=in.(state,chats)" }], () => {
          void this.refreshSnapshots();
        }, 300),
        // Own commands only: the filter runs on the server.
        subscribeToChanges(`pao-commands-${uid}`, [{ table: "pao_commands", filter: `created_by=eq.${uid}` }], () => {
          void this.refreshCommands();
        }, 200),
        subscribeToChanges("pao-messages", ["pao_messages"], () => {
          void this.refreshMessages();
        }, 250)
      ];
      this.pollTimer = setInterval(() => {
        if (document.visibilityState === "visible")
          void this.refreshAll();
      }, POLL_MS);
      this.clockTimer = setInterval(() => this.now.set(Date.now()), CLOCK_TICK_MS);
      document.addEventListener("visibilitychange", this.onVisible);
      yield this.refreshAll(true);
      this.loaded.set(true);
    });
  }
  stopLive() {
    for (const h of this.handles)
      h.destroy();
    this.handles = [];
    if (this.pollTimer)
      clearInterval(this.pollTimer);
    if (this.clockTimer)
      clearInterval(this.clockTimer);
    if (this.catchUpTimer)
      clearTimeout(this.catchUpTimer);
    for (const cancel of [...this.waits])
      cancel();
    this.pollTimer = null;
    this.clockTimer = null;
    this.catchUpTimer = null;
    document.removeEventListener("visibilitychange", this.onVisible);
  }
  refreshAll(force = false) {
    return Promise.all([this.refreshSnapshots(force), this.refreshCommands(), this.refreshMessages()]);
  }
  /**
   * Both snapshot rows. A cheap look at the timestamps first, and the (large) JSON only for a
   * row that actually changed: the poll runs every 30 seconds and the Mac may be quiet.
   */
  refreshSnapshots(force = false) {
    return __async(this, null, function* () {
      const seq = ++this.snapshotSeq;
      const metaRes = yield bookingsDb.from("pao_snapshot").select("id, updated_at").in("id", ["state", "chats"]);
      if (seq !== this.snapshotSeq)
        return;
      if (metaRes.error) {
        this.syncError.set(metaRes.error.message);
        return;
      }
      const rows = metaRes.data ?? [];
      for (const row of rows) {
        if (!force && this.appliedStamp.get(row.id) === row.updated_at)
          continue;
        const res = yield bookingsDb.from("pao_snapshot").select("data").eq("id", row.id).maybeSingle();
        if (seq !== this.snapshotSeq)
          return;
        if (res.error) {
          this.syncError.set(res.error.message);
          return;
        }
        const body = res.data;
        if (!body)
          continue;
        if (row.id === "state") {
          this.state.set(parseStateData(body.data));
          this.stateStamp.set(row.updated_at);
        } else {
          this.chats.set(parseChatsData(body.data));
        }
        this.appliedStamp.set(row.id, row.updated_at);
      }
      this.syncError.set(null);
      this.seedChatRead();
    });
  }
  refreshCommands() {
    return __async(this, null, function* () {
      const uid = this.userId();
      if (!uid)
        return;
      const seq = ++this.commandSeq;
      const { data, error } = yield bookingsDb.from("pao_commands").select("*").eq("created_by", uid).order("created_at", { ascending: false }).limit(300);
      if (seq !== this.commandSeq)
        return;
      if (error) {
        this.syncError.set(error.message);
        return;
      }
      const next = data ?? [];
      const before = new Map(this.commands().map((c) => [c.id, c.status]));
      this.commands.set(next);
      if (next.some((c) => c.status !== "new" && before.get(c.id) === "new"))
        void this.refreshSnapshots();
    });
  }
  refreshMessages() {
    return __async(this, null, function* () {
      const seq = ++this.messageSeq;
      const { data, error } = yield bookingsDb.from("pao_messages").select("*").order("created_at", { ascending: false }).limit(300);
      if (seq !== this.messageSeq)
        return;
      if (error) {
        this.syncError.set(error.message);
        return;
      }
      this.messages.set((data ?? []).reverse());
      this.seedChatRead();
    });
  }
  // ═══ Commands ═════════════════════════════════════════════════════════════════
  /** The newest command for a thing, for the "En cola / Hecho / Falló" line on its card. */
  latestCommand(family, target = "") {
    return this.latest().get(`${family}:${target}`);
  }
  enqueue(kind, target, payload) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("pao_commands").insert({ kind, target, payload }).select("*").single();
      if (error || !data) {
        this.toast.error("No se pudo enviar. Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.");
        return null;
      }
      const created = data;
      this.commands.update((list) => [created, ...list.filter((c) => c.id !== created.id)]);
      this.catchUpSoon();
      return created;
    });
  }
  /** Whatever was just asked changes something on the Mac: read the snapshot again shortly. */
  catchUpSoon() {
    if (this.catchUpTimer)
      clearTimeout(this.catchUpTimer);
    this.catchUpTimer = setTimeout(() => {
      this.catchUpTimer = null;
      void this.refreshAll();
    }, CATCH_UP_MS);
  }
  send(kind, target, payload) {
    return __async(this, null, function* () {
      return (yield this.enqueue(kind, target, payload)) !== null;
    });
  }
  /** Publish exactly `text` as the answer (it is sent as typed: no trimming, no changes). */
  approveComment(id, option, text) {
    return this.send("comment_approve", id, { option, text });
  }
  /** Post even though the comment was already answered somewhere else. */
  forceComment(id, option, text) {
    return this.send("comment_force", id, { option, text });
  }
  skipComment(id) {
    return this.send("comment_skip", id, {});
  }
  /** The person answers it herself: the card waits and leaves on its own. */
  selfComment(id) {
    return this.send("comment_self", id, {});
  }
  /** Put a comment she meant to answer herself back on the list. */
  reopenComment(id) {
    return this.send("comment_reopen", id, {});
  }
  jobCommand(kind, id) {
    return this.send(kind, id, {});
  }
  stopEverything() {
    return __async(this, null, function* () {
      const ok = yield this.send("stop_all", null, {});
      if (ok)
        this.toast.info("Orden enviada: parar todo.");
      return ok;
    });
  }
  resumeEverything() {
    return __async(this, null, function* () {
      const ok = yield this.send("resume_all", null, {});
      if (ok)
        this.toast.info("Orden enviada: reanudar todo.");
      return ok;
    });
  }
  ideaFeedback(id, vote, reason) {
    return this.send("idea_feedback", id, { vote, reason });
  }
  newChat(name, text) {
    return __async(this, null, function* () {
      const ok = yield this.send("chat_new", null, { name, text });
      if (ok)
        this.toast.info("Creando el chat. Aparecer\xE1 en un momento.");
      return ok;
    });
  }
  // ═══ Reload buttons ════════════════════════════════════════════════════════════
  isReloading(target) {
    return this.reloadingNow().has(target);
  }
  /**
   * What the reload button in a screen's header does. `comments` and `daily` run that job now
   * (`job_run`), `state` asks the Mac to push its state now (`refresh`). The button spins until the
   * Mac closes the order, and the Mac's own result line ("arrancó", "ya está corriendo: lo nuevo
   * aparece solo", "ahora no: ...") is shown as a toast.
   */
  reload(target) {
    return __async(this, null, function* () {
      if (this.isReloading(target))
        return;
      this.reloadingNow.update((set) => new Set(set).add(target));
      try {
        const order = target === "state" ? yield this.enqueue("refresh", null, {}) : yield this.enqueue("job_run", RELOAD_JOB[target], {});
        if (!order)
          return;
        if (!this.macOnline()) {
          this.toast.info("El Mac no est\xE1 en l\xEDnea. La orden queda en fila y se hace apenas vuelva.");
          return;
        }
        const closed = yield this.waitForOrder(order.id, RELOAD_WAIT_MS);
        if (!closed) {
          this.toast.info("El Mac todav\xEDa no contesta. La orden sigue en fila.");
        } else if (closed.status === "failed") {
          this.toast.error(closed.result?.trim() ? sentence(closed.result) : "No se pudo hacer. Int\xE9ntalo de nuevo.", 6500);
        } else {
          const text = closed.result?.trim() ? sentence(closed.result) : "Listo";
          this.toast.info(text, text.length > 60 ? 6500 : 3800);
        }
      } finally {
        this.reloadingNow.update((set) => {
          const next = new Set(set);
          next.delete(target);
          return next;
        });
      }
    });
  }
  /** Resolves with the order once the Mac has closed it, or null after `timeoutMs` (or when the panel closes). */
  waitForOrder(id, timeoutMs) {
    return new Promise((resolve) => {
      const started = Date.now();
      let lastPull = started;
      const finish = (order) => {
        clearInterval(timer);
        this.waits.delete(cancel);
        resolve(order);
      };
      const cancel = () => finish(null);
      const timer = setInterval(() => {
        const order = this.commands().find((c) => c.id === id);
        if (order && order.status !== "new")
          return finish(order);
        if (Date.now() - started > timeoutMs)
          return finish(null);
        if (Date.now() - lastPull > 4e3) {
          lastPull = Date.now();
          void this.refreshCommands();
        }
      }, 500);
      this.waits.add(cancel);
    });
  }
  // ═══ Captures ═════════════════════════════════════════════════════════════════
  /**
   * The capture of one comment's thread (snapshot row `shot:<comment id>`), read only when someone
   * asks for it. `version` is the comment's `shot_at`: a new capture of the same comment is a new
   * entry. Null when it cannot be read.
   */
  loadShot(commentId, version) {
    return __async(this, null, function* () {
      const key = `${commentId}|${version ?? ""}`;
      const cached = this.shots.get(key);
      if (cached)
        return cached;
      const { data, error } = yield bookingsDb.from("pao_snapshot").select("data").eq("id", `shot:${commentId}`).maybeSingle();
      if (error || !data)
        return null;
      const shot = parseShot(data.data);
      if (!shot)
        return null;
      if (this.shots.size >= SHOTS_KEPT)
        this.shots.delete(this.shots.keys().next().value);
      this.shots.set(key, shot);
      return shot;
    });
  }
  // ═══ Chat ═════════════════════════════════════════════════════════════════════
  /** Write to a chat. `chatId` null = the main chat. */
  sendMessage(text, chatId) {
    return __async(this, null, function* () {
      const { data, error } = yield bookingsDb.from("pao_messages").insert({ author: "user", chat_id: chatId, text, user_label: this.userLabel() }).select("*").single();
      if (error || !data) {
        this.toast.error("No se pudo enviar el mensaje. Int\xE9ntalo de nuevo.");
        return false;
      }
      const created = data;
      this.messages.update((list) => [...list.filter((m) => m.id !== created.id), created]);
      return true;
    });
  }
  thread(param) {
    return buildThread(param, this.chats(), this.messages(), this.chatRead(), this.userId());
  }
  draft(param) {
    return this.drafts()[param] ?? "";
  }
  setDraft(param, text) {
    this.drafts.update((d) => __spreadProps(__spreadValues({}, d), { [param]: text }));
  }
  /** Open the main chat with `text` already in the box: what "Pedirle a Claude que lo revise" does. */
  askClaude(text) {
    this.setDraft(MAIN_CHAT_PARAM, text);
    void this.router.navigate([PAO_PANEL_PATH, "chat", MAIN_CHAT_PARAM]);
  }
  markChatRead(param) {
    this.chatRead.update((r) => __spreadProps(__spreadValues({}, r), { [param]: Date.now() }));
    saveJson(READ_KEY, this.chatRead());
  }
  /** A chat this device has never seen starts out read, so old history is not "new". */
  seedChatRead() {
    const read = this.chatRead();
    const unseen = this.chatSummaries().filter((c) => read[c.param] === void 0);
    if (unseen.length === 0)
      return;
    const now = Date.now();
    this.chatRead.update((r) => __spreadValues(__spreadValues({}, r), Object.fromEntries(unseen.map((c) => [c.param, now]))));
    saveJson(READ_KEY, this.chatRead());
  }
  // ═══ Alerts ═══════════════════════════════════════════════════════════════════
  dismissAlert(alert) {
    this.dismissed.update((list) => [...list, alertKey(alert)].slice(-DISMISSED_MAX));
    saveJson(DISMISSED_KEY, this.dismissed());
  }
  static {
    this.\u0275fac = function PaoPanelService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoPanelService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PaoPanelService, factory: _PaoPanelService.\u0275fac });
  }
};

// src/app/pao-panel/ui/pao-icon.component.ts
function PaoIconComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path");
  }
  if (rf & 2) {
    const d_r1 = ctx.$implicit;
    \u0275\u0275attribute("d", d_r1);
  }
}
var CYCLE = ["M4 12a8 8 0 0 1 13.7-5.7L20 8.5", "M20 4v4.5h-4.5", "M20 12a8 8 0 0 1-13.7 5.7L4 15.5", "M4 20v-4.5h4.5"];
var ICONS = {
  instagram: [
    "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z",
    "M16 11.4a4 4 0 1 1-7.9 1.2 4 4 0 0 1 7.9-1.2z",
    "M17.5 6.5h.01"
  ],
  facebook: ["M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"],
  comment: [
    "M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.1A8.4 8.4 0 0 1 3.5 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5z",
    "M8 10h8",
    "M8 14h5"
  ],
  sparkle: [
    "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z",
    "M19 16v4",
    "M17 18h4"
  ],
  bulb: [
    "M9 18h6",
    "M10 21h4",
    "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"
  ],
  clock: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z", "M12 7v5l3 2"],
  chart: ["M5 21V11", "M12 21V4", "M19 21v-7"],
  stop: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z", "M9 9h6v6H9z"],
  pause: ["M8 5v14", "M16 5v14"],
  play: ["M7 4l13 8-13 8z"],
  run: CYCLE,
  refresh: CYCLE,
  "thumb-up": [
    "M7 10v12",
    "M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"
  ],
  "thumb-down": [
    "M17 14V2",
    "M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.6l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9z"
  ],
  external: ["M14 4h6v6", "M20 4l-9 9", "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  x: ["M6 6l12 12", "M18 6L6 18"],
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
  image: ["M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z", "M4 16l5-5 4 4 2.5-2.5L20 17", "M9 8.5h.01"],
  "chevron-down": ["M6 9l6 6 6-6"],
  "chevron-right": ["M9 6l6 6-6 6"],
  "arrow-left": ["M19 12H5", "M11 6l-6 6 6 6"],
  send: ["M22 2 11 13", "M22 2l-7 20-4-9-9-4z"],
  user: ["M20 21v-1a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v1", "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"],
  logout: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "M16 17l5-5-5-5", "M21 12H9"],
  alert: ["M12 3l10 18H2z", "M12 10v4.5", "M12 18h.01"],
  info: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z", "M12 11v5", "M12 8h.01"],
  pulse: ["M3 12h4l3-8 4 16 3-8h4"],
  users: [
    "M17 21v-1a5 5 0 0 0-5-5H8a5 5 0 0 0-5 5v1",
    "M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
    "M21 21v-1a4 4 0 0 0-3-3.9",
    "M16 3.1a4 4 0 0 1 0 7.8"
  ],
  eye: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z", "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"]
};
var PaoIconComponent = class _PaoIconComponent {
  constructor() {
    this.name = input.required();
    this.size = input(20);
    this.paths = computed(() => ICONS[this.name()]);
  }
  static {
    this.\u0275fac = function PaoIconComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaoIconComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PaoIconComponent, selectors: [["app-pao-icon"]], inputs: { name: [1, "name"], size: [1, "size"] }, decls: 3, vars: 2, consts: [["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", "focusable", "false"]], template: function PaoIconComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(0, "svg", 0);
        \u0275\u0275repeaterCreate(1, PaoIconComponent_For_2_Template, 1, 1, ":svg:path", null, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("width", ctx.size())("height", ctx.size());
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.paths());
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: inline-flex;\n  flex: none;\n  line-height: 0;\n}\nsvg[_ngcontent-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=pao-icon.component.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PaoIconComponent, { className: "PaoIconComponent", filePath: "src/app/pao-panel/ui/pao-icon.component.ts", lineNumber: 85 });
})();

export {
  graphemeCount,
  firstGrapheme,
  codePointCount,
  toMs,
  clock,
  relativeTime,
  dayTime,
  shortDate,
  num,
  localDay,
  safeUrl,
  chipFor,
  historyChip,
  needsPerson,
  isEditable,
  isLocked,
  platformName,
  commentLink,
  authorLabel,
  writtenLabel,
  loadJson,
  saveJson,
  PaoPanelService,
  PaoIconComponent
};
//# sourceMappingURL=chunk-5COYPIDI.js.map
