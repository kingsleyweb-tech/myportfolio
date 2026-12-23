import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { projects } from '../data/projects';

/** Only projects with a logo of their own, so there is always one on screen. */
const marked = projects.filter((project) => project.logo);

/** The hero's orbit, reduced to a separator. */
function Orbit() {
  return (
    <svg viewBox="0 0 40 24" className="h-[0.6em] w-auto shrink-0 text-tide" fill="none" aria-hidden>
      <ellipse cx="20" cy="12" rx="17" ry="6.5" transform="rotate(-14 20 12)" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="12" r="2.6" fill="currentColor" />
    </svg>
  );
}

function Run() {
  return (
    <ul className="flex shrink-0 items-center">
      {marked.map((project, index) => (
        <li key={project.slug} className="flex shrink-0 items-center gap-[0.45em] pr-[0.9em]">
          <img src={project.logo} alt="" width={44} height={44} decoding="sync" className="size-[1.05em] rounded-[22%] object-contain" />
          <span className={`whitespace-nowrap ${index % 2 ? 'italic' : ''}`}>{project.name}</span>
          <span className="pl-[0.45em]"><Orbit /></span>
        </li>
      ))}
    </ul>
  );
}

/** Slow band of project names. Decorative: every project is listed properly further down. */
export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="on-dark relative border-t border-white/15 bg-ink text-white">
      <div className="marquee overflow-hidden py-7 lg:py-8" aria-hidden>
        <div className="marquee-track display flex w-max text-[clamp(1.15rem,2.9vw,2.6rem)] leading-[1.3]" style={paused ? { animationPlayState: 'paused' } : undefined}>
          <Run />
          <Run />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Play the moving project names' : 'Pause the moving project names'}
        className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center text-mist transition-colors hover:text-white motion-reduce:hidden lg:right-4"
      >
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </div>
  );
}
