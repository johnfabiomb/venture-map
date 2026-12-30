/** Community: what explorers post about a place (reviews, photos, visits, likes) and the spots they add. */

export type PostType = 'review' | 'photo' | 'spot' | 'spot_photo' | 'comment';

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
  /** Who else is in it: the explorers its author tagged who said yes. */
  with: CommunityAuthor[];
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
  /** Who found the place: the map's creator for every place it started with. */
  foundBy: CommunityAuthor | null;
}

export type FeedItem =
  | ({ type: 'photo' } & PlacePhoto)
  | ({ type: 'review' } & PlaceReview)
  | ({ type: 'spot' } & FeedSpot)
  | ({ type: 'spot_photo' } & FeedSpotPhoto);

/**
 * A spot an explorer added to the map: a photo of somewhere in Malta that is not one of the map's
 * places, pinned where it was taken. The name is optional; `title` is what to show either way
 * ("A spot near Golden Bay" when it has none).
 */
export interface MapSpot {
  id: string;
  lat: number;
  lon: number;
  path: string;
  thumbUrl: string;
  name: string | null;
  title: string;
  /** The closest map place within 3 km, if any. */
  nearSlug: string | null;
  likeCount: number;
  /** Waiting for an admin: only its author (and admins) see it. */
  pending: boolean;
  mine: boolean;
}

export interface SpotComment {
  id: string;
  body: string;
  createdAt: string;
  mine: boolean;
  author: CommunityAuthor;
}

/**
 * A photo another explorer (or the finder, again) added to a spot, credited to them. Waiting ones
 * are seen only by their author until an admin approves them.
 */
export interface SpotPhoto {
  id: string;
  url: string;
  thumbUrl: string;
  width: number | null;
  height: number | null;
  caption: string;
  createdAt: string;
  pending: boolean;
  mine: boolean;
  author: CommunityAuthor;
  /** Who else is in it: the explorers its author tagged who said yes. */
  with: CommunityAuthor[];
}

/** One spot's page. */
export interface SpotDetail extends MapSpot {
  url: string;
  width: number | null;
  height: number | null;
  note: string;
  createdAt: string;
  /** Taken off the map by reports or an admin (only its author and admins can still open it). */
  hidden: boolean;
  liked: boolean;
  author: CommunityAuthor;
  /** Who else is in the spot's own photo (tagged by its finder, and said yes). */
  with: CommunityAuthor[];
  /** The closest place and how far it is, in metres. */
  near: { slug: string; title: string; m: number } | null;
  /** Other explorers' photos of it (and my own waiting ones), oldest first. */
  photos: SpotPhoto[];
  comments: SpotComment[];
}

/** A spot in the Explorers feed: shaped like a photo, with its title and how many comments it has. */
export interface FeedSpot extends PlacePhoto {
  title: string;
  commentCount: number;
}

/** A photo someone added to a spot, in the feed and the admin queue: shaped like a photo, with the spot it is of. */
export interface FeedSpotPhoto extends PlacePhoto {
  spotId: string;
  title: string;
}

/** A comment on a spot, as the admin's moderation queue lists it (only reported or hidden ones). */
export interface QueueComment {
  id: string;
  spotId: string;
  body: string;
  /** The spot it is on. */
  title: string;
  createdAt: string;
  author: CommunityAuthor;
}

/** One row of the admin's moderation queue. */
export type ModerationItem = (
  | ({ type: 'photo' } & PlacePhoto)
  | ({ type: 'review' } & PlaceReview)
  | ({ type: 'spot' } & FeedSpot & {
      name: string | null; lat: number; lon: number;
      /** A waiting spot close to one already on the map (within 150 m): maybe a copy of it. */
      nearSpot: { id: string; title: string; m: number } | null;
      /** A waiting spot standing on a map place (within 100 m): maybe a photo of that place. */
      atPlace: { slug: string; title: string; m: number } | null;
    })
  | ({ type: 'spot_photo' } & FeedSpotPhoto)
  | ({ type: 'comment' } & QueueComment)
) & { hidden: boolean; reports: number };

/** One of my own spots, for the Me page. */
export interface MySpot {
  id: string;
  thumbUrl: string;
  title: string;
  pending: boolean;
  hidden: boolean;
  likeCount: number;
  commentCount: number;
  createdAt: string;
}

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
  /** Explored together: a photo of them with a mate there (on passports only). */
  together?: boolean;
}

export interface MyCommunity {
  visited: PlaceVisit[];
  reviews: number;
  /** Approved photos; the waiting ones are photosPending. */
  photos: number;
  photosPending: number;
  likes: number;
  /** The spots I added, newest first (waiting ones included). */
  spots: MySpot[];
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
  /** The spots they found that are on the map. */
  spots: { id: string; thumbUrl: string; title: string; likeCount: number }[];
  spotCount: number;
  /** Map places they found (the creator found every place the map started with). */
  placesFound: number;
  /** Where the person looking stands with them. */
  mateStatus: MateStatus;
  mateCount: number;
  /** Their Top 8: the creator, then the mates they explored the most places with, then faces. */
  topMates: CommunityAuthor[];
  /** Places (and spots) they explored with someone: tagged in a photo, both said yes. */
  togetherCount: number;
  /** Whom they explored with, the most places first, and how many places with each. */
  exploredWith: (CommunityAuthor & { places: number })[];
  /** For a signed-in visitor on someone else's passport: the places the two of them explored together. */
  withMe: { count: number; places: TogetherPlace[] } | null;
}

/** A place or spot two explorers were tagged together at. */
export interface TogetherPlace {
  kind: 'place' | 'spot';
  slug: string | null;
  spotId: string | null;
  title: string;
  thumbUrl: string | null;
}

/** What a tag is on: a place photo, a spot's own photo, or a photo added to a spot. */
export type TagTarget = 'photo' | 'spot' | 'spot_photo';

/** A tag just made: the mate it names (null for an invite link) and the token of the link that asks them. */
export interface MadeTag {
  id: string | null;
  token: string;
  mate: CommunityAuthor | null;
}

/**
 * What a tag link (/malta/together?t=) shows. `asked`: waiting for the mate it names; `open`: an
 * invite anyone who was there can claim; `confirmed`: they said yes, the photo waits for approval;
 * `settled`: yes and approved, paid; `declined`: they said no.
 */
export interface TogetherTag {
  id: string;
  tagger: CommunityAuthor;
  /** The author's invite code: someone who joins from the link pays them the referral XP. */
  code: string | null;
  tagged: CommunityAuthor | null;
  state: 'asked' | 'open' | 'confirmed' | 'settled' | 'declined';
  expired: boolean;
  kind: 'place' | 'spot';
  slug: string | null;
  spotId: string | null;
  title: string;
  url: string | null;
  width: number | null;
  height: number | null;
  approved: boolean;
  with: CommunityAuthor[];
  /** The visitor is the one it asks. */
  mine: boolean;
  /** The visitor made it. */
  own: boolean;
  /** What exploring together pays each of the two. */
  xp: number;
  /** What saying yes pays the visitor: the together XP, plus the visit and verified bonus where not paid yet. */
  reward: number;
}

/** A tag waiting for my answer (the Me page). */
export interface WaitingTag {
  id: string;
  token: string;
  tagger: CommunityAuthor;
  kind: 'place' | 'spot';
  slug: string | null;
  spotId: string | null;
  title: string;
  thumbUrl: string | null;
  createdAt: string;
}

/**
 * Malta Mates: `mates` once both have added each other; `added` I added them and they have not
 * added me back; `added_you` the other way round.
 */
export type MateStatus = 'self' | 'mates' | 'added' | 'added_you' | 'none';

export type Mate = CommunityAuthor & { since: string };

/** My Malta Mates, and the adds still waiting on one side. */
export interface MyMates {
  mates: Mate[];
  /** Added me; waiting for me to add them back. */
  addedYou: Mate[];
  /** I added them; waiting for them. */
  added: Mate[];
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
  /** A together week: it counts only with a mate tagged in the photo who says yes, and then for both. */
  together: boolean;
  /** The signed-in explorer has already earned it this week. */
  done: boolean;
}

/** Two explorers and how many places (and spots) they explored together: a row of the top duos. */
export interface TopDuo {
  rank: number;
  a: CommunityAuthor;
  b: CommunityAuthor;
  places: number;
}

/** One explorer's face, for the row of avatars on sign-in prompts. */
export interface ExplorerFace {
  uid: string;
  displayName: string;
  photoURL: string;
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
