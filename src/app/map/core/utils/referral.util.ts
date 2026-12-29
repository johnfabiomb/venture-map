const KEY = 'vm_ref';
/** process_referral only counts an account made in the last 7 days, so an older code is worthless. */
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Keeps the invite code a visitor arrived with until they sign in. localStorage, not the tab's
 * sessionStorage: the email sign-in link opens a new tab, which is where the code used to be lost.
 */
export function rememberReferral(code: string): void {
  const clean = code.trim().toUpperCase();
  if (!/^[A-Z0-9]{4,16}$/.test(clean)) return;
  try { localStorage.setItem(KEY, JSON.stringify({ code: clean, at: Date.now() })); } catch { /* private mode */ }
}

/** The remembered code, once: it is cleared as it is read so a later sign-in never reuses it. */
export function takeReferral(): string | null {
  try {
    const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw) return null;
    if (!raw.startsWith('{')) return raw;  // a code stored by the previous version, as plain text
    const { code, at } = JSON.parse(raw) as { code?: string; at?: number };
    return code && at && Date.now() - at < MAX_AGE_MS ? code : null;
  } catch {
    return null;
  }
}
