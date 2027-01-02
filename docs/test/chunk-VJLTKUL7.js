import {
  bookingsDb
} from "./chunk-756Q34RN.js";
import {
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// src/app/booking/core/utils/realtime.util.ts
function subscribeToChanges(channelName, tables, onChange, debounceMs = 400) {
  let timer = null;
  const debounced = () => {
    if (timer)
      clearTimeout(timer);
    timer = setTimeout(onChange, debounceMs);
  };
  let channel = bookingsDb.channel(channelName);
  for (const entry of tables) {
    const { table, filter } = typeof entry === "string" ? { table: entry, filter: void 0 } : entry;
    channel = channel.on("postgres_changes", __spreadValues({ event: "*", schema: "public", table }, filter ? { filter } : {}), debounced);
  }
  channel.subscribe();
  return {
    destroy: () => {
      if (timer)
        clearTimeout(timer);
      bookingsDb.removeChannel(channel);
    }
  };
}

export {
  subscribeToChanges
};
//# sourceMappingURL=chunk-VJLTKUL7.js.map
