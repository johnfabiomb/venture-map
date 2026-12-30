import {
  haversineM
} from "./chunk-BTGTD2WG.js";

// src/app/map/core/utils/spots.util.ts
var SAME_SPOT_M = 80;
function spotAt(lat, lon, spots, withinM = SAME_SPOT_M) {
  let best = null;
  for (const spot of spots) {
    if (spot.pending && !spot.mine)
      continue;
    const m = haversineM(lat, lon, spot.lat, spot.lon);
    if (m <= withinM && (!best || m < best.m))
      best = { spot, m: Math.round(m) };
  }
  return best;
}

export {
  spotAt
};
//# sourceMappingURL=chunk-IU5VRBJF.js.map
