// localStorage that never throws. Some in-app browsers and strict privacy settings block storage, and a bare
// localStorage call then throws, which stops whatever component made it (the welcome popup and the install card did).
// Reading gives null and writing does nothing there, so the app behaves as on a first visit.

export function readLocal(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function writeLocal(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* storage blocked */ }
}
