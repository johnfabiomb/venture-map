// Shared string "enums" (a const object plus a type of the same name) used by models, services and templates.
// Difficulty comes from locations.json; UserRole, GroupRole and GroupStatus mirror CHECK constraints in the database.
// ── Difficulty ────────────────────────────────────────────────────────────────
export const Difficulty = { Easy: 'easy', Moderate: 'moderate', Hard: 'hard' } as const;
export type Difficulty = typeof Difficulty[keyof typeof Difficulty];

// ── Island ────────────────────────────────────────────────────────────────────
export const Island = { Malta: 'malta', Gozo: 'gozo', Comino: 'comino' } as const;
export type Island = typeof Island[keyof typeof Island];

// ── MapPointType ──────────────────────────────────────────────────────────────
export const MapPointType = { Destination: 'destination', Parking: 'parking', Waypoint: 'waypoint' } as const;
export type MapPointType = typeof MapPointType[keyof typeof MapPointType];

// ── GroupStatus ───────────────────────────────────────────────────────────────
export const GroupStatus = {
  Open:      'open',
  Full:      'full',
  Exploring: 'exploring',
  Cancelled: 'cancelled',
  Completed: 'completed',
  Archived:  'archived',
} as const;
export type GroupStatus = typeof GroupStatus[keyof typeof GroupStatus];

// ── GroupRole ─────────────────────────────────────────────────────────────────
export const GroupRole = { Leader: 'leader', Member: 'member' } as const;
export type GroupRole = typeof GroupRole[keyof typeof GroupRole];

// ── UserRole ──────────────────────────────────────────────────────────────────
export const UserRole = { Explorer: 'explorer', Admin: 'admin', Guide: 'guide' } as const;
export type UserRole = typeof UserRole[keyof typeof UserRole];

// ── ExperienceType ────────────────────────────────────────────────────────────
// What a provider actually lets you *do* — drives the experience pin icon.
export const ExperienceType = {
  Wakeboard: 'wakeboard',
  Wakesurf:  'wakesurf',
  Wakefoil:  'wakefoil',
  Tube:      'tube',
  Buggy:     'buggy',
  Quad:      'quad',
  TukTuk:    'tuktuk',
  Jeep:      'jeep',
  Boat:      'boat',
  Kayak:     'kayak',
  Dive:      'dive',
  Stay:      'stay',
} as const;
export type ExperienceType = typeof ExperienceType[keyof typeof ExperienceType];

// ── EventCategory ─────────────────────────────────────────────────────────────
// Bucket for Malta events (parties, concerts…) — drives the event pin/card styling.
export const EventCategory = {
  Party:           'party',
  PoolBeach:       'pool-beach',
  Nightlife:       'nightlife',
  ConcertFestival: 'concert-festival',
  Boat:            'boat',
} as const;
export type EventCategory = typeof EventCategory[keyof typeof EventCategory];
