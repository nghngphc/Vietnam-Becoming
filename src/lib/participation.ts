import type { WorldId } from '../content/types';

/**
 * Participation store for THE FUTURE I BELIEVE IN.
 *
 * No personal data: the only thing recorded is "one more choice for world X".
 *
 * Two adapters:
 *  - local  (default): counts live in this browser's localStorage. Right for a single
 *    exhibition kiosk/wall; on a phone it only ever shows that phone's own choice.
 *    The UI labels this honestly as "counted on this screen only".
 *  - remote: set VITE_PARTICIPATION_API to an endpoint implementing
 *      GET  {api}            -> { "counts": { "heritage": 12, ... } }
 *      POST {api}  {"world":"heritage","previous":"delta"|null} -> same shape
 *    and the same UI becomes a real shared, polled tally.
 *
 * Nothing here ever invents numbers.
 */
export type Counts = Partial<Record<WorldId, number>>;
export interface Tally { counts: Counts; scope: 'device' | 'shared' }

const KEY = 'vb2030.counts.v1';
const MINE = 'vb2030.mine.v1';
const API = import.meta.env.VITE_PARTICIPATION_API as string | undefined;
const channel = 'BroadcastChannel' in window ? new BroadcastChannel('vb2030') : null;

const readLocal = (): Counts => {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
};

export const myChoice = (): WorldId | null => {
  try { return (localStorage.getItem(MINE) as WorldId) || null; } catch { return null; }
};

export async function getTally(): Promise<Tally> {
  if (API) {
    try {
      const r = await fetch(API);
      if (r.ok) return { counts: (await r.json()).counts ?? {}, scope: 'shared' };
    } catch { /* fall through to device counts, labelled as such */ }
  }
  return { counts: readLocal(), scope: 'device' };
}

/**
 * Record a choice. In personal mode a visitor changing their mind moves their one choice;
 * in kiosk mode (many visitors, one screen) every confirmed choice counts.
 */
export async function recordChoice(world: WorldId, kiosk: boolean): Promise<void> {
  const previous = kiosk ? null : myChoice();
  if (previous === world) return;
  try { if (!kiosk) localStorage.setItem(MINE, world); } catch { /* private mode */ }
  if (API) {
    try {
      await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ world, previous }) });
      return;
    } catch { /* fall back to local */ }
  }
  const c = readLocal();
  if (previous && c[previous]) c[previous] = Math.max(0, (c[previous] ?? 0) - 1);
  c[world] = (c[world] ?? 0) + 1;
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* ignore */ }
  channel?.postMessage('update');
}

/** Live updates: other tabs on this device (local) or polling (remote). */
export function subscribe(cb: (t: Tally) => void): () => void {
  let alive = true;
  const pull = () => getTally().then((t) => alive && cb(t));
  pull();
  const onStorage = (e: StorageEvent) => e.key === KEY && pull();
  window.addEventListener('storage', onStorage);
  channel?.addEventListener('message', pull);
  const timer = API ? window.setInterval(pull, 5000) : 0;
  return () => {
    alive = false;
    window.removeEventListener('storage', onStorage);
    channel?.removeEventListener('message', pull);
    if (timer) window.clearInterval(timer);
  };
}
