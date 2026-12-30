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

export {
  shareLink
};
//# sourceMappingURL=chunk-YJFSDGMD.js.map
