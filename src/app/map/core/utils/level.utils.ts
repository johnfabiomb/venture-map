// The six explorer levels (names, XP thresholds, perks) and the progress maths shown on the Me page, XP toast and levels dialog.
import { IconName } from '@map/ui/icon/icon.component';

export interface LevelDefinition {
  id: number;
  name: string;
  icon: IconName;
  minXp: number;
  description: string;
  /** What reaching it gives you. Only things the app really does. */
  perk: string;
}

/**
 * The thresholds mirror `level_for_xp()` in the map database, which is the source of
 * truth: the server stores the level, the app only reads it and draws the progress bar.
 * A level is XP and nothing else (the old day gates and "New" first day made the app
 * show a different level than the database stored and the leaderboard ranked by).
 */
export const LEVELS: LevelDefinition[] = [
  { id: 1, name: 'Explorer',  icon: 'compass',    minXp: 0,
    description: "You've just arrived on the island.",
    perk: 'Post photos, rate places and climb the rankings' },
  { id: 2, name: 'Wanderer',  icon: 'footprints', minXp: 150,
    description: 'Venturing beyond the tourist trail.',
    perk: 'Wanderer badge on your photos and reviews' },
  { id: 3, name: 'Scout',     icon: 'binoculars', minXp: 500,
    description: "You've got a nose for hidden spots.",
    perk: 'Scout badge and a blue ring on your profile' },
  { id: 4, name: 'Navigator', icon: 'anchor',     minXp: 1500,
    description: 'You know the coastline by heart.',
    perk: 'Gold Navigator badge and ring' },
  { id: 5, name: 'Pioneer',   icon: 'flame',      minXp: 4000,
    description: "Discovered Malta's best kept secrets.",
    perk: 'Pioneer flame badge' },
  { id: 6, name: 'Legend',    icon: 'crown',      minXp: 10000,
    description: 'A true islander. Malta runs in your veins.',
    perk: 'The Legend crown, for good' },
];

export function getLevel(id: number): LevelDefinition {
  return LEVELS.find(l => l.id === id) ?? LEVELS[0];
}

export function getLevelForXp(xp: number): LevelDefinition {
  let result = LEVELS[0];
  for (const level of LEVELS) if (xp >= level.minXp) result = level;
  return result;
}

export function getNextLevel(currentId: number): LevelDefinition | null {
  return LEVELS.find(l => l.id === currentId + 1) ?? null;
}

/** 0..1 through the current level, 1 at the top level. */
export function levelProgress(xp: number): number {
  const current = getLevelForXp(xp);
  const next = getNextLevel(current.id);
  if (!next) return 1;
  return Math.min(1, Math.max(0, (xp - current.minXp) / (next.minXp - current.minXp)));
}
