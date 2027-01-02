import { PaoHealthCheck, PaoHealthItem, PaoHealthLevel, PaoStateData } from './pao-panel.models';
import { clock, dayTime, relativeTime, toMs } from './pao-panel.format';

/**
 * Turns the snapshot into the "Estado" checklist, in plain Spanish.
 *
 * The panel is a live bridge to one Mac, so the first question is always "is the Mac there".
 * When it is not, every other line is a last known value and is marked `stale` instead of being
 * presented as current.
 *
 * One list, never two: when the Mac sends its own `health.checks` those ARE the rows, and the
 * rows this file works out from `mac_seen_at`, `claude_ok`, `facebook_signed_in` and the jobs are
 * only the fallback for a Mac that does not send them.
 */

export interface PaoHealthInput {
  state: PaoStateData | null;
  /** When the Mac last wrote the snapshot (epoch ms), or null if it never has. */
  lastSeen: number | null;
  macOnline: boolean;
  now: number;
}

function item(
  id: string, label: string, level: PaoHealthLevel, detail: string, reviewText: string | null, stale: boolean,
): PaoHealthItem {
  return { id, label, level, detail, reviewText, stale };
}

function macItem(i: PaoHealthInput): PaoHealthItem {
  const label = 'Mac encendido y conectado';
  if (i.lastSeen === null) {
    return item('mac', label, 'bad', 'El Mac todavía no ha enviado datos. Tus órdenes quedan en fila.',
      'El Mac no ha enviado datos al panel todavía. Revisa por qué.', false);
  }
  if (!i.macOnline) {
    const since = clock(i.lastSeen);
    return item('mac', label, 'bad',
      `El Mac no responde desde ${since}: puede estar apagado, dormido o sin internet. Tus órdenes quedan en fila.`,
      `El Mac no responde desde las ${since}. Cuando vuelva, revisa por qué se desconectó.`, false);
  }
  return item('mac', label, 'ok', `Última señal ${relativeTime(i.lastSeen, i.now)}.`, null, false);
}

function claudeItem(state: PaoStateData, i: PaoHealthInput, stale: boolean): PaoHealthItem {
  const label = 'Claude responde';
  const h = state.health ?? {};
  const at = toMs(h.claude_ok_at);
  if (h.satura_running === false) {
    return item('claude', label, 'bad', 'Satura no está abierto en el Mac, así que Claude no puede trabajar.',
      'Satura no está abierto en el Mac. Ábrelo y revisa que todo siga funcionando.', stale);
  }
  if (h.claude_ok === false) {
    const when = at !== null ? ` La última vez que respondió fue ${dayTime(at, i.now)}.` : '';
    return item('claude', label, 'bad', `Claude no respondió en la última prueba.${when}`,
      'Claude no respondió en la última prueba de salud. Revisa qué pasó.', stale);
  }
  if (h.claude_ok === true) {
    return item('claude', label, 'ok', at !== null ? `Última respuesta ${dayTime(at, i.now)}.` : 'Responde bien.', null, stale);
  }
  return item('claude', label, 'unknown', 'Todavía no hay una prueba reciente.', null, stale);
}

function facebookItem(state: PaoStateData, stale: boolean): PaoHealthItem {
  const label = 'Sesión de Facebook abierta';
  const signedIn = state.health?.facebook_signed_in;
  if (signedIn === true) return item('facebook', label, 'ok', 'La sesión está abierta.', null, stale);
  if (signedIn === false) {
    return item('facebook', label, 'bad', 'La sesión de Facebook se cerró. Hay que volver a entrar desde el Mac.',
      'La sesión de Facebook se cerró. Dime qué tengo que hacer para volver a entrar.', stale);
  }
  return item('facebook', label, 'unknown', 'Todavía no se ha verificado.', null, stale);
}

function metaItem(state: PaoStateData, stale: boolean): PaoHealthItem {
  const label = 'Sin advertencias de Meta';
  const warning = state.health?.warning;
  if (typeof warning === 'string' && warning.trim() !== '') {
    return item('meta', label, 'warn', warning.trim(),
      `Meta mostró esta advertencia: "${warning.trim()}". Revisa si hay que hacer algo.`, stale);
  }
  return item('meta', label, 'ok', 'Meta no ha mostrado advertencias.', null, stale);
}

function jobsItem(state: PaoStateData, i: PaoHealthInput, stale: boolean): PaoHealthItem {
  const label = 'Trabajos sin fallas';
  const failedJobs = (state.jobs ?? []).filter(j => j.state === 'failed');
  const errors = state.health?.errors ?? [];
  if (failedJobs.length === 0 && errors.length === 0) {
    return item('jobs', label, 'ok', 'Ningún trabajo tiene fallas.', null, stale);
  }

  const lines: string[] = [];
  for (const e of errors.slice(0, 3)) {
    const at = toMs(e.at);
    lines.push(`${e.job ? `${e.job}: ` : ''}${e.text}${at !== null ? ` (${dayTime(at, i.now)})` : ''}`);
  }
  if (lines.length === 0) {
    lines.push(`Fallaron: ${failedJobs.map(j => j.name ?? j.id).join(', ')}.`);
  }
  const detail = lines.join(' ');
  return item('jobs', label, 'bad', detail, `Hay trabajos con fallas: ${detail} Revísalos por favor.`, stale);
}

/** A check last run longer ago than this shows when, so an old "Claude responde" is not read as current. */
const CHECK_FRESH_MS = 5 * 60 * 1000;

/** The rows the Mac sent itself. The Mac's own light (id "mac") also says when it last spoke. */
function checkItems(checks: PaoHealthCheck[], i: PaoHealthInput, stale: boolean): PaoHealthItem[] {
  const items = checks.map(c => {
    // When the Mac has gone quiet its last "todo bien" means nothing: say what is happening instead.
    if (c.id === 'mac' && !i.macOnline) return macItem(i);

    const at = toMs(c.at);
    const given = c.detail?.trim() ?? '';
    let detail = given || (c.ok ? '' : 'Hay un problema.');
    if (c.id === 'mac' && i.lastSeen !== null) detail = `${detail ? `${detail} ` : ''}Última señal ${relativeTime(i.lastSeen, i.now)}.`;
    else if (at !== null && i.now - at > CHECK_FRESH_MS) detail = `${detail ? `${detail} ` : ''}Comprobado ${relativeTime(at, i.now)}.`;

    return item(
      `check-${c.id}`, c.label, c.ok ? 'ok' : 'bad', detail,
      c.ok ? null : `Falló esta revisión: ${c.label}. ${detail} Revísala por favor.`,
      stale && c.id !== 'mac',
    );
  });
  // A Mac that sends checks but none for itself still needs its row.
  return checks.some(c => c.id === 'mac') ? items : [macItem(i), ...items];
}

/** The rows worked out here from the snapshot's plain fields (an older Mac that sends no `checks`). */
function derivedItems(state: PaoStateData, i: PaoHealthInput, stale: boolean): PaoHealthItem[] {
  const items: PaoHealthItem[] = [macItem(i)];
  if (state.health) items.push(claudeItem(state, i, stale), facebookItem(state, stale), metaItem(state, stale));
  items.push(jobsItem(state, i, stale));
  return items;
}

export function buildHealthItems(i: PaoHealthInput): PaoHealthItem[] {
  if (!i.state) return [macItem(i)];

  // Everything but the Mac's own light was true the last time the Mac spoke. Say so when it has gone quiet.
  const stale = !i.macOnline;
  const checks = i.state.health?.checks ?? [];
  return checks.length > 0 ? checkItems(checks, i, stale) : derivedItems(i.state, i, stale);
}

/** One colour for the header dot: red beats amber beats green. Unknown items do not count. */
export function overallLevel(items: PaoHealthItem[]): PaoHealthLevel {
  if (items.some(x => x.level === 'bad')) return 'bad';
  if (items.some(x => x.level === 'warn')) return 'warn';
  if (items.every(x => x.level === 'unknown')) return 'unknown';
  return 'ok';
}
