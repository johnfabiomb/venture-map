/** Community: what explorers post about a place (reviews, photos, visits, likes). */

export type PostType = 'review' | 'photo';

export interface CommunityAuthor {
  id: string;
  name: string;
  photo: string | null;
  level: number;
  admin: boolean;
}

export interface PlacePhoto {
  id: string;
  slug: string;
  path: string;
  url: string;
  thumbUrl: string;
  width: number | null;
  height: number | null;
  caption: string;
  likeCount: number;
  createdAt: string;
  liked: boolean;
  /** Waiting for an admin: only its author (and admins) see it. */
  pending: boolean;
  /** An admin picked it for the place's own gallery, where it shows with the author's name. */
  featured: boolean;
  author: CommunityAuthor;
}

export interface PlaceReview {
  id: string;
  slug: string;
  rating: number;
  body: string;
  likeCount: number;
  createdAt: string;
  edited: boolean;
  liked: boolean;
  /** The author marked the place as visited. */
  visited: boolean;
  /** An admin approved the author's photo of the place: proof they were there. */
  verified: boolean;
  author: CommunityAuthor;
}

export interface PlaceSummary {
  ratingAvg: number | null;
  ratingCount: number;
  photoCount: number;
  visitCount: number;
}

export interface MyPlaceState {
  review: { id: string; rating: number; body: string } | null;
  visited: boolean;
  onsite: boolean;
  /** An admin approved one of my photos of this place: a visit that cannot be undone. */
  verified: boolean;
  /** My photos of this place still waiting for an admin. */
  pendingPhotos: number;
  /** How many more photos of this place still earn XP (waiting ones already count). */
  photoXpLeft: number;
}

export interface PlaceCommunity {
  summary: PlaceSummary;
  mine: MyPlaceState | null;
  photos: PlacePhoto[];
  /** Picked for the place's gallery, in the order an admin picked them. */
  featured: PlacePhoto[];
  reviews: PlaceReview[];
}

export type FeedItem =
  | ({ type: 'photo' } & PlacePhoto)
  | ({ type: 'review' } & PlaceReview);

/** The community rating of one place, for lists and pins. */
export interface PlaceRating {
  ratingAvg: number | null;
  ratingCount: number;
  visitCount: number;
  photoCount: number;
}

/** What one action is worth, read from the server's xp_rules. */
export interface XpRule {
  action: string;
  xp: number;
  label: string;
}

/** Every XP-paying write answers with this. */
export interface XpResult {
  gained: number;
  xp: number;
  level: number;
}

/** A "been here" mark: verified once an admin approved a photo of it by the same person. */
export interface PlaceVisit {
  slug: string;
  onsite: boolean;
  verified: boolean;
  at: string;
}

export interface MyCommunity {
  visited: PlaceVisit[];
  reviews: number;
  /** Approved photos; the waiting ones are photosPending. */
  photos: number;
  photosPending: number;
  likes: number;
}

/** One explorer's public footprint: the Malta Passport a shared link opens. */
export interface ExplorerPassport {
  author: CommunityAuthor;
  /** Their invite code: every passport link is also their invitation. */
  code: string | null;
  xp: number;
  since: string;
  visited: PlaceVisit[];
  photos: PlacePhoto[];
  photoCount: number;
  reviews: number;
}

/** One explorer's year on the map (Your Malta Wrapped), read only by its owner. */
export interface WrappedYear {
  year: number;
  since: string | null;
  /** Places opened during the year, most opened first. */
  places: { slug: string; views: number; saved: boolean; shared: boolean }[];
  /** Explorers who opened at least one place that year, and how many of them opened fewer than you. */
  explorers: number;
  fewer: number;
  visits: number;
  verified: number;
  photos: number;
  xp: number;
}

/** This week in Malta: a short list of places; an approved photo from one of them, posted this week, pays `xp`. */
export interface WeeklyQuest {
  weekStart: string;
  title: string;
  blurb: string;
  slugs: string[];
  xp: number;
  /** The signed-in explorer has already earned it this week. */
  done: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  photoUrl: string | null;
  level: number;
  xp: number;
}

/** A server refusal, turned into a sentence the visitor can act on. */
export class CommunityError extends Error {
  constructor(readonly code: string, message: string) { super(message); }
}
