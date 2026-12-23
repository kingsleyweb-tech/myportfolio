import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectLinks, ProjectLogo } from '../components/ProjectParts';
import { Reveal } from '../components/Reveal';
import { Shot } from '../components/Shot';
import { profile } from '../data/profile';
import { byTier, type Project } from '../data/projects';

function Name({ project, className }: { project: Project; className: string }) {
  return (
    <h3 className={`display ${className}`}>
      <Link to={`/work/${project.slug}`} className="decoration-1 underline-offset-[0.14em] hover:underline">{project.name}</Link>
    </h3>
  );
}

function More({ project }: { project: Project }) {
  return (
    <Link to={`/work/${project.slug}`} className="group/more inline-flex items-center gap-2 font-medium text-teal">
      How {project.name} works
      <ArrowRight size={17} aria-hidden className="transition-transform group-hover/more:translate-x-1" />
    </Link>
  );
}

function FeatureList({ project, count }: { project: Project; count: number }) {
  return (
    <ul className="border-t border-line">
      {project.features.slice(0, count).map((feature) => <li key={feature} className="border-b border-line py-2.5">{feature}</li>)}
    </ul>
  );
}

/** Small screenshot on the left, details on the right, with a rule between rows. */
function FeatureRow({ project }: { project: Project }) {
  return (
    <article className="group grid gap-x-12 gap-y-7 border-t border-line py-12 md:grid-cols-12 lg:gap-x-16 lg:py-16">
      <div className="md:col-span-5">
        <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block"><Shot project={project} sizes="(min-width: 1344px) 480px, (min-width: 768px) 38vw, 92vw" /></Link>
      </div>
      <div className="md:col-span-7">
        <div className="flex items-center gap-4">
          <ProjectLogo project={project} size={52} />
          <div>
            <Name project={project} className="text-[clamp(2rem,3.4vw,2.9rem)]" />
            <p className="mt-1 text-slate">{project.kind}</p>
          </div>
        </div>
        <p className="mt-5 max-w-[60ch] text-[1.1rem] leading-relaxed">{project.summary}</p>
        <div className="mt-5"><FeatureList project={project} count={3} /></div>
        <p className="mt-5 text-slate"><span className="font-medium text-ink">My part: </span>{project.contribution}</p>
        <p className="mt-2 text-slate"><span className="font-medium text-ink">Built with: </span>{project.stack.join(', ')}</p>
        <div className="mt-6 flex flex-wrap items-baseline gap-x-7 gap-y-3"><ProjectLinks project={project} /><More project={project} /></div>
      </div>
    </article>
  );
}

function Standard({ project }: { project: Project }) {
  return (
    <article className="group">
      <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className="block max-w-[23rem]"><Shot project={project} sizes="(min-width: 440px) 368px, 92vw" /></Link>
      <div className="mt-5 flex items-center gap-4">
        <ProjectLogo project={project} size={44} />
        <Name project={project} className="text-[clamp(1.6rem,2.3vw,2rem)]" />
      </div>
      <p className="mt-4 max-w-[54ch]">{project.summary}</p>
      <p className="mt-3 max-w-[54ch] text-slate">{project.contribution}</p>
      <p className="mt-3 text-slate"><span className="font-medium text-ink">Built with: </span>{project.stack.join(', ')}</p>
      <div className="mt-5 flex flex-wrap items-baseline gap-x-7 gap-y-3"><ProjectLinks project={project} /><More project={project} /></div>
    </article>
  );
}

function CompactRow({ project }: { project: Project }) {
  const live = project.links[0];
  return (
    <li data-slug={project.slug} className="group relative border-t border-line last:border-b">
      <div className="grid gap-x-8 gap-y-2 py-6 transition-[padding] duration-300 md:grid-cols-12 md:items-baseline lg:group-hover:pl-4">
        <h3 className="display text-[1.65rem] md:col-span-4">
          <Link to={`/work/${project.slug}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{project.name}</Link>
        </h3>
        <p className="text-slate md:col-span-6">{project.summary}</p>
        {live && (
          <a href={live.href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 justify-self-start font-medium md:col-span-2 md:justify-self-end">
            <span className="link-line">Open<span className="sr-only"> {project.name} (opens in a new tab)</span></span><ArrowUpRight size={17} aria-hidden />
          </a>
        )}
      </div>
    </li>
  );
}

/** Compact rows. With a mouse, the hovered project's screenshot follows the pointer. */
function CompactList() {
  const items = byTier('compact');
  const [hovered, setHovered] = useState<Project | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  return (
    <div
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const slug = (event.target as Element).closest('[data-slug]')?.getAttribute('data-slug');
        setHovered(items.find((item) => item.slug === slug && item.image) ?? null);
        if (preview.current) preview.current.style.translate = `${event.clientX + 28}px ${event.clientY - 110}px`;
      }}
      onPointerLeave={() => setHovered(null)}
    >
      <ul>{items.map((project) => <CompactRow key={project.slug} project={project} />)}</ul>
      <div ref={preview} aria-hidden className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[19rem] transition-[opacity,scale] duration-300 lg:block ${hovered ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
        {hovered && <Shot project={hovered} sizes="304px" eager />}
      </div>
    </div>
  );
}

function ViewAll() {
  return (
    <Link to="/work" className="group/all inline-flex items-center gap-2.5 rounded-full bg-deep px-7 py-3.5 font-semibold text-white transition-colors hover:bg-ink">
      View all projects
      <ArrowRight size={18} aria-hidden className="transition-transform group-hover/all:translate-x-1" />
    </Link>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap pb-28 pt-20 lg:pt-28" aria-labelledby="work-title">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 id="work-title" className="display text-[clamp(2.8rem,6vw,5.25rem)]">Things I’ve <em>built</em></h2>
        <ViewAll />
      </div>
      {byTier('feature').map((project) => <Reveal key={project.slug}><FeatureRow project={project} /></Reveal>)}
      <div className="grid gap-x-12 gap-y-16 border-t border-line py-16 md:grid-cols-2 lg:gap-x-16">
        {byTier('standard').map((project) => <Reveal key={project.slug}><Standard project={project} /></Reveal>)}
      </div>
      <Reveal>
        <h3 className="sr-only">More projects</h3>
        <CompactList />
      </Reveal>
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
        <ViewAll />
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium">
          <span className="link-line">Public code on GitHub</span><ArrowUpRight size={17} aria-hidden />
        </a>
      </div>
    </section>
  );
}
