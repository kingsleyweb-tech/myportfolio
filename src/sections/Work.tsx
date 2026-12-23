import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
    <Link to={`/work/${project.slug}`} className="group/more mt-7 inline-flex items-center gap-2 font-medium text-teal">
      How {project.name} works
      <ArrowRight size={17} aria-hidden className="transition-transform group-hover/more:translate-x-1" />
    </Link>
  );
}

/** Full-width screenshot with the details set in two columns beneath it. */
function WideFeature({ project, eager }: { project: Project; eager?: boolean }) {
  return (
    <article className="group">
      <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true"><Shot project={project} sizes="(min-width: 1344px) 1240px, 92vw" eager={eager} /></Link>
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-5">
            <ProjectLogo project={project} size={64} />
            <div>
              <Name project={project} className="text-[clamp(2.2rem,4.4vw,3.75rem)]" />
              <p className="mt-1 text-slate">{project.kind}</p>
            </div>
          </div>
          <p className="mt-6 max-w-[56ch] text-[1.15rem] leading-relaxed">{project.summary}</p>
          <ProjectLinks project={project} className="mt-7" />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <FeatureList project={project} count={4} />
          <p className="mt-6 text-slate"><span className="font-medium text-ink">My part: </span>{project.contribution}</p>
          <p className="mt-3 text-slate"><span className="font-medium text-ink">Built with: </span>{project.stack.join(', ')}</p>
          <More project={project} />
        </div>
      </div>
    </article>
  );
}

function FeatureList({ project, count }: { project: Project; count: number }) {
  return (
    <ul className="border-t border-line">
      {project.features.slice(0, count).map((feature) => <li key={feature} className="border-b border-line py-2.5">{feature}</li>)}
    </ul>
  );
}

/** Screenshot and text side by side. */
function RowFeature({ project, flip }: { project: Project; flip?: boolean }) {
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Shot project={project} sizes="(min-width: 1024px) 56vw, 92vw" />
      </Link>
      <div className="lg:col-span-5">
        <ProjectLogo project={project} size={56} />
        <Name project={project} className="mt-5 text-[clamp(2.1rem,3.6vw,3.1rem)]" />
        <p className="mt-1 text-slate">{project.kind}</p>
        <p className="mt-5 text-[1.1rem] leading-relaxed">{project.summary}</p>
        <div className="mt-6"><FeatureList project={project} count={3} /></div>
        <p className="mt-5 text-slate"><span className="font-medium text-ink">My part: </span>{project.contribution}</p>
        <p className="mt-3 text-slate"><span className="font-medium text-ink">Built with: </span>{project.stack.join(', ')}</p>
        <ProjectLinks project={project} className="mt-6" />
        <More project={project} />
      </div>
    </article>
  );
}

function Standard({ project }: { project: Project }) {
  return (
    <article className="group">
      <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true"><Shot project={project} sizes="(min-width: 768px) 45vw, 92vw" /></Link>
      <div className="mt-6 flex items-center gap-4">
        <ProjectLogo project={project} size={44} />
        <Name project={project} className="text-[clamp(1.7rem,2.5vw,2.2rem)]" />
      </div>
      <p className="mt-4 max-w-[54ch]">{project.summary}</p>
      <p className="mt-3 max-w-[54ch] text-slate">{project.contribution}</p>
      <p className="mt-3 text-slate"><span className="font-medium text-ink">Built with: </span>{project.stack.join(', ')}</p>
      <ProjectLinks project={project} className="mt-5" />
      <More project={project} />
    </article>
  );
}

function CompactRow({ project }: { project: Project }) {
  const live = project.links[0];
  return (
    <li className="group relative border-t border-line last:border-b">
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

export function Work() {
  const [simplex, huddle, vendora, alertBridge] = byTier('feature');
  return (
    <section id="work" className="wrap pb-28 pt-20 lg:pt-28" aria-labelledby="work-title">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 id="work-title" className="display text-[clamp(2.8rem,6vw,5.25rem)]">Things I’ve <em>built</em></h2>
        <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 font-semibold text-white transition-colors hover:bg-ink">
          All public code <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
      <div className="space-y-24 lg:space-y-32">
        <WideFeature project={simplex} />
        <Reveal><RowFeature project={huddle} /></Reveal>
        <Reveal><RowFeature project={vendora} flip /></Reveal>
        <Reveal><WideFeature project={alertBridge} /></Reveal>
        <div className="grid gap-x-12 gap-y-20 border-t border-line pt-20 md:grid-cols-2 lg:gap-x-16">
          {byTier('standard').map((project) => <Reveal key={project.slug}><Standard project={project} /></Reveal>)}
        </div>
        <Reveal>
          <h3 className="sr-only">More projects</h3>
          <ul>{byTier('compact').map((project) => <CompactRow key={project.slug} project={project} />)}</ul>
        </Reveal>
      </div>
    </section>
  );
}
