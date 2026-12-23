/** Shortest path between two nodes (Dijkstra), skipping any that are switched off. */
export type Link = readonly [from: string, to: string, delay: number];

export function shortestRoute(links: readonly Link[], start: string, end: string, off: ReadonlySet<string>) {
  const best = new Map<string, { delay: number; path: string[] }>([[start, { delay: 0, path: [start] }]]);
  const done = new Set<string>();

  for (;;) {
    let current: string | undefined;
    for (const [id, entry] of best) {
      if (!done.has(id) && (current === undefined || entry.delay < best.get(current)!.delay)) current = id;
    }
    if (current === undefined) return null;
    const here = best.get(current)!;
    if (current === end) return here;
    done.add(current);

    for (const [a, b, delay] of links) {
      const next = a === current ? b : b === current ? a : undefined;
      if (!next || off.has(next) || done.has(next)) continue;
      const total = here.delay + delay;
      if (total < (best.get(next)?.delay ?? Infinity)) best.set(next, { delay: total, path: [...here.path, next] });
    }
  }
}
