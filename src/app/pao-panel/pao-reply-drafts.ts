import { Injectable, signal } from '@angular/core';
import { loadJson, saveJson } from './pao-panel.storage';

export type ReplyTab = 1 | 2;

/** What one comment's reply box remembers. `e1` / `e2` exist only for a tab the person has typed in. */
interface StoredDraft {
  tab: ReplyTab;
  e1?: string;
  e2?: string;
  /** Last change, epoch ms: old entries are dropped when the panel opens. */
  at: number;
}

const KEY = 'pao.panel.replyDrafts';
const KEEP_DAYS = 30;
const KEEP_MAX = 200;

function loadStored(): Record<string, StoredDraft> {
  const all = loadJson<Record<string, StoredDraft>>(KEY, {});
  const oldest = Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1000;
  const fresh = Object.entries(all)
    .filter(([, d]) => typeof d?.at === 'number' && d.at >= oldest)
    .sort(([, a], [, b]) => b.at - a.at)
    .slice(0, KEEP_MAX);
  return Object.fromEntries(fresh);
}

/**
 * The reply boxes of the comment cards: which option tab is open, and what the person has typed
 * in each tab that the Mac's suggestion does not already say.
 *
 * Two rules keep a reply from ever being lost or overwritten:
 *  - What the Mac suggests (option1 / option2) is not stored here. A tab the person has not typed
 *    in simply shows whatever the snapshot currently says, so a refreshed suggestion appears in it.
 *    A tab they HAVE typed in keeps their text, whatever the snapshot does.
 *  - Every change is written to localStorage at once, keyed by comment id, so a reload, a closed
 *    tab or a dead battery loses nothing. An entry goes when the comment is long gone (30 days).
 *
 * The text is stored and returned exactly as typed: no trimming, no normalising, no length limit.
 */
@Injectable()
export class PaoReplyDrafts {
  private readonly store = signal<Record<string, StoredDraft>>(loadStored());

  /** The open tab; option 1 until the person picks 2. */
  tab(id: string): ReplyTab {
    return this.store()[id]?.tab ?? 1;
  }

  setTab(id: string, tab: ReplyTab): void {
    this.update(id, d => ({ ...d, tab }));
  }

  /** What the person typed in this tab, or undefined if they have not touched it. */
  edit(id: string, tab: ReplyTab): string | undefined {
    const d = this.store()[id];
    return tab === 1 ? d?.e1 : d?.e2;
  }

  /** What the box shows: their text if they wrote in this tab, else the Mac's suggestion. */
  text(id: string, tab: ReplyTab, suggestion: string | undefined): string {
    return this.edit(id, tab) ?? suggestion ?? '';
  }

  setEdit(id: string, tab: ReplyTab, value: string): void {
    this.update(id, d => (tab === 1 ? { ...d, e1: value } : { ...d, e2: value }));
  }

  /** Back to the Mac's suggestion for this tab. */
  restore(id: string, tab: ReplyTab): void {
    this.update(id, d => {
      const next = { ...d };
      if (tab === 1) delete next.e1; else delete next.e2;
      return next;
    });
  }

  private update(id: string, change: (d: StoredDraft) => StoredDraft): void {
    this.store.update(all => {
      const current = all[id] ?? { tab: 1 as ReplyTab, at: 0 };
      return { ...all, [id]: { ...change(current), at: Date.now() } };
    });
    saveJson(KEY, this.store());
  }
}
