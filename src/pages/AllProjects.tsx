import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectLogo } from '../components/ProjectParts';
import { Shot } from '../components/Shot';
import { projects, type Project } from '../data/projects';

const uses = (project: Project, ...tools: string[]) => project.stack.some((item) => tools.includes(item));

/** Filters read the project data, so new projects sort themselves. */
const filters: { label: string; test: (project: Project) => boolean }[] = [
  { label: 'All', test: () => true },
  { label: 'AI', test: (project) => uses(project, 'Gemini', 'OpenRouter', 'Cloudflare Workers AI') },
  { label: 'Real-time', test: (project) => uses(project, 'LiveKit', 'WebRTC', 'Socket.IO') },
  { label: 'Desktop', test: (project) => uses(project, 'Electron') },
  { label: 'Experiments', test: (project) => project.tier === 'exploration' },
];

export function AllProjects() {
  const [active, setActive] = useState(0);
  const shown = projects.filter(filters[active].test);

  return (
    <section className="wrap pb-28 pt-32 lg:pt-40" aria-labelledby="all-title">
      <Link to="/" className="inline-flex items-center gap-2 font-medium text-teal"><ArrowLeft size={17} aria-hidden />Home</Link>
      <h1 id="all-title" className="display mt-8 text-[clamp(3rem,7.5vw,6.5rem)]">All <em>projects</em></h1>
      <p className="mt-5 max-w-[52ch] text-[1.15rem] text-slate">Choose any project to see why it exists, what it does and which parts I built.</p>

      <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((filter, index) => (
            <button key={filter.label} type="button" aria-pressed={index === active} onClick={() => setActive(index)} className={`min-h-11 rounded-full px-4 font-medium transition-colors ${index === active ? 'bg-deep text-white' : 'hover:bg-line'}`}>
              {filter.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-slate sm:ml-auto">{shown.length} projects</p>
      </div>

      <ul key={active} className="mt-8 grid gap-x-10 gap-y-14 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, index) => (
          <li key={project.slug} className="group brief-line relative" style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}>
            {project.image ? (
              <Shot project={project} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" eager={index < 3} />
            ) : (
              <div className="grid aspect-[16/10] place-items-center rounded-[6px] bg-ink px-6 text-center" aria-hidden>
                <span className="display text-[1.9rem] italic text-white">{project.name}</span>
              </div>
            )}
            <div className="mt-5 flex items-center gap-3.5">
              <ProjectLogo project={project} size={40} />
              <div>
                <h2 className="display text-[1.55rem]">
                  <Link to={`/work/${project.slug}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{project.name}</Link>
                </h2>
                <p className="text-[0.95rem] text-slate">{project.kind}</p>
              </div>
            </div>
            <p className="mt-3">{project.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
