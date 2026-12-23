import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link as PageLink } from 'react-router-dom';
import { shortestRoute, type Link } from '../lib/route';

const nodes: Record<string, { x: number; y: number; label: string }> = {
  you: { x: 50, y: 180, label: 'You' },
  a: { x: 185, y: 70, label: 'A' },
  b: { x: 195, y: 290, label: 'B' },
  c: { x: 325, y: 180, label: 'C' },
  d: { x: 455, y: 70, label: 'D' },
  e: { x: 460, y: 290, label: 'E' },
  site: { x: 590, y: 180, label: 'Site' },
};
const routers = ['a', 'b', 'c', 'd', 'e'];
const links: Link[] = [
  ['you', 'a', 9], ['you', 'b', 14], ['a', 'c', 8], ['b', 'c', 6], ['a', 'd', 21],
  ['c', 'd', 7], ['c', 'e', 10], ['b', 'e', 19], ['d', 'site', 9], ['e', 'site', 8],
];

/** A playable miniature of the Network Routing Simulator. */
export function RouteDemo() {
  const [off, setOff] = useState<ReadonlySet<string>>(new Set());
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.4 });
  const route = shortestRoute(links, 'you', 'site', off);
  const path = route?.path ?? [];
  const onRoute = (a: string, b: string) => path.some((id, i) => (id === a && path[i + 1] === b) || (id === b && path[i + 1] === a));
  const line = path.map((id, i) => `${i ? 'L' : 'M'} ${nodes[id].x} ${nodes[id].y}`).join(' ');

  const toggle = (id: string) =>
    setOff((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <div className="mt-24 grid items-center gap-x-16 gap-y-10 border-t border-white/15 pt-16 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h3 className="display text-[clamp(2rem,3.6vw,3rem)]">Switch a <em>router off</em></h3>
        <p className="mt-4 text-mist">
          Tap any letter and the traffic finds the next fastest way across. This is a small version of my{' '}
          <PageLink to="/work/network-routing-simulator" className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-tide">Network Routing Simulator</PageLink>.
        </p>
        <p className="mt-7 min-h-[4.5rem]" aria-live="polite">
          {route ? (
            <>
              <span className="display block text-[2.2rem] text-tide">{route.delay} ms</span>
              <span className="text-mist">{path.map((id) => nodes[id].label).join(' to ')}</span>
            </>
          ) : (
            <>
              <span className="display block text-[2.2rem]">No route left</span>
              <span className="text-mist">Turn a router back on to reconnect.</span>
            </>
          )}
        </p>
        <button type="button" onClick={() => setOff(new Set())} disabled={!off.size} className="mt-5 min-h-11 rounded-full border border-white/30 px-5 font-medium transition-[opacity,border-color] hover:border-white disabled:opacity-40">
          Turn everything on
        </button>
      </div>

      <div ref={stage} className="relative aspect-[640/360] lg:col-span-8">
        <svg viewBox="0 0 640 360" className="absolute inset-0 size-full" aria-hidden>
          {links.map(([a, b, delay]) => {
            const active = onRoute(a, b);
            const dead = off.has(a) || off.has(b);
            const [p, q] = [nodes[a], nodes[b]];
            return (
              <g key={a + b} className="transition-opacity duration-300" opacity={dead ? 0.18 : 1}>
                <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={active ? '#86c5ca' : '#4b565c'} strokeWidth={active ? 2.5 : 1.25} strokeDasharray={dead ? '4 6' : undefined} className="transition-[stroke] duration-300" />
                <text x={(p.x + q.x) / 2} y={(p.y + q.y) / 2 + 5} textAnchor="middle" className="text-[24px] sm:text-[14px]" fill={active ? '#ffffff' : '#a9b3b7'} stroke="#0d1012" strokeWidth="7" paintOrder="stroke">{delay}</text>
              </g>
            );
          })}
          {route && inView && [0, 0.8, 1.6].map((delay) => (
            <circle key={line + delay} r="5" fill="#fff" className="packet" style={{ offsetPath: `path("${line}")`, animationDelay: `${delay}s` }} />
          ))}
        </svg>
        {Object.entries(nodes).map(([id, node]) => {
          const place = { left: `${(node.x / 640) * 100}%`, top: `${(node.y / 360) * 100}%` };
          const base = 'absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full font-semibold sm:size-14';
          if (!routers.includes(id)) return <span key={id} style={place} className={`${base} bg-white text-[0.9rem] text-ink`}>{node.label}</span>;
          const isOff = off.has(id);
          return (
            <button
              key={id}
              type="button"
              style={place}
              aria-pressed={!isOff}
              aria-label={`Router ${node.label}`}
              onClick={() => toggle(id)}
              className={`${base} border-[1.5px] transition-[background-color,color,border-color,scale] duration-200 hover:scale-110 active:scale-95 ${isOff ? 'border-dashed border-mist bg-ink text-mist line-through' : path.includes(id) ? 'border-tide bg-deep text-white' : 'border-mist bg-coal text-white'}`}
            >
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
