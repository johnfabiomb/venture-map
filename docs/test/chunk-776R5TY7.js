import {
  __async
} from "./chunk-TWWAJFRB.js";

// src/app/map/core/utils/share.util.ts
function shareLink(d) {
  return __async(this, null, function* () {
    if (navigator.share) {
      try {
        yield navigator.share(d);
        return "shared";
      } catch (e) {
        if (e?.name === "AbortError")
          return "cancelled";
      }
    }
    try {
      yield navigator.clipboard.writeText(`${d.text} ${d.url}`);
      return "copied";
    } catch {
      return "failed";
    }
  });
}
function copyText(text) {
  return __async(this, null, function* () {
    try {
      yield navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  });
}

export {
  shareLink,
  copyText
};
//# sourceMappingURL=chunk-776R5TY7.js.map
