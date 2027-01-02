import { bookingsDb } from '@booking/core/db/supabase.bookings';

export interface RealtimeHandle { destroy: () => void; }

/** A table to watch. `filter` is a PostgREST-style row filter, e.g. `created_by=eq.<uid>`. */
export interface RealtimeTable { table: string; filter?: string; }

/**
 * Subscribe to Postgres changes on one or more tables and run `onChange`
 * (debounced) whenever any of them change. RLS scopes events to the caller.
 * Returns a handle whose `destroy()` cleans up the channel + timer.
 *
 * Shared by the admin bookings list, the Work board and the Pao panel so the realtime
 * wiring lives in exactly one place. A bare string watches the whole table; pass a
 * `{ table, filter }` to narrow it server-side.
 */
export function subscribeToChanges(
  channelName: string,
  tables: (string | RealtimeTable)[],
  onChange: () => void,
  debounceMs = 400,
): RealtimeHandle {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const debounced = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(onChange, debounceMs);
  };

  let channel = bookingsDb.channel(channelName);
  for (const entry of tables) {
    const { table, filter } = typeof entry === 'string' ? { table: entry, filter: undefined } : entry;
    channel = channel.on(
      'postgres_changes',
      { event: '*', schema: 'public', table, ...(filter ? { filter } : {}) },
      debounced,
    );
  }
  channel.subscribe();

  return {
    destroy: () => {
      if (timer) clearTimeout(timer);
      bookingsDb.removeChannel(channel);
    },
  };
}
