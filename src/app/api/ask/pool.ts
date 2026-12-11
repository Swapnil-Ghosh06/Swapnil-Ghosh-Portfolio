// Which Gemini key to use next. Each key keeps a health record: how fast it answered lately, how many calls it has in
// flight, and how many times in a row it failed. A failing key rests (15 s, then 30 s, 60 s ... up to 10 min) instead
// of being hammered; a rejected key (401/403) is dropped until the server restarts. Pure logic, no I/O.

type Health = { ms: number; busy: number; fails: number; until: number; dead: boolean };

export function createPool(now: () => number = Date.now) {
  const health = new Map<string, Health>();
  const get = (k: string) => {
    let h = health.get(k);
    if (!h) health.set(k, (h = { ms: 3000, busy: 0, fails: 0, until: 0, dead: false }));
    return h;
  };
  // Lower is better: recent speed, plus a heavy penalty per call already running on the key.
  const cost = (h: Health) => h.ms + h.busy * 5000 + h.fails * 1000;

  return {
    /** The healthiest usable key not in `skip`, or undefined when every key is resting, dead or skipped. */
    pick(keys: string[], skip: Set<string>) {
      const t = now();
      let best: string | undefined;
      for (const k of keys) {
        const h = get(k);
        if (h.dead || h.until > t || skip.has(k)) continue;
        if (!best || cost(h) < cost(get(best))) best = k;
      }
      if (best) get(best).busy++;
      return best;
    },
    /** The call answered in `ms`. */
    ok(k: string, ms: number) {
      const h = get(k);
      h.busy = Math.max(0, h.busy - 1);
      h.fails = 0;
      h.ms = h.ms * 0.7 + ms * 0.3;
    },
    /** The call failed with this HTTP status (0: timeout or network). A bad request (400) is our fault, not the key's. */
    fail(k: string, status: number) {
      const h = get(k);
      h.busy = Math.max(0, h.busy - 1);
      if (status === 401 || status === 403) h.dead = true;
      if (status === 400) return;
      h.fails++;
      h.until = now() + Math.min(600_000, 15_000 * 2 ** (h.fails - 1));
    },
    /** The call was cancelled because another one answered first: no verdict on the key. */
    drop(k: string) {
      const h = get(k);
      h.busy = Math.max(0, h.busy - 1);
    },
  };
}
