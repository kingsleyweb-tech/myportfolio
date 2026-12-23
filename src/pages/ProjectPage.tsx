import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProjectLinks, ProjectLogo } from '../components/ProjectParts';
import { Shot } from '../components/Shot';
import { findProject, projects } from '../data/projects';
import { NotFound } from './NotFound';

export function ProjectPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFound />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <article className="wrap pb-24 pt-32 lg:pt-40">
        <Link to="/#work" className="inline-flex items-center gap-2 font-medium text-teal"><ArrowLeft size={17} aria-hidden />All projects</Link>
        <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <ProjectLogo project={project} size={76} />
            <h1 className="display mt-6 text-[clamp(2.7rem,6.6vw,5.75rem)]">{project.name}</h1>
            <p className="mt-3 text-[1.15rem] text-slate">{project.kind}</p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1.2rem] leading-relaxed">{project.summary}</p>
            <ProjectLinks project={project} className="mt-6" />
          </div>
        </header>
        {project.image && <div className="mt-14"><Shot project={project} sizes="(min-width: 1344px) 1240px, 92vw" eager /></div>}
        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            <section><h2 className="display text-[2.1rem]">Why it exists</h2><p className="mt-4 text-[1.15rem] leading-relaxed">{project.problem}</p></section>
            <section>
              <h2 className="display text-[2.1rem]">What it does</h2>
              <ul className="mt-5 border-t border-line">{project.features.map((feature) => <li key={feature} className="border-b border-line py-3.5 text-[1.1rem]">{feature}</li>)}</ul>
            </section>
          </div>
          <dl className="space-y-8 lg:col-span-4 lg:col-start-9">
            <div><dt className="font-semibold">My part</dt><dd className="mt-2 text-slate">{project.contribution}</dd></div>
            <div><dt className="font-semibold">Where it stands</dt><dd className="mt-2 text-slate">{project.stage}</dd></div>
            <div><dt className="font-semibold">Built with</dt><dd className="mt-2 text-slate">{project.stack.join(', ')}</dd></div>
          </dl>
        </div>
      </article>
      <nav aria-label="Next project" className="on-dark bg-ink text-white">
        <Link to={`/work/${next.slug}`} className="group wrap flex items-center justify-between gap-6 py-16 lg:py-24">
          <span><span className="text-mist">Next project</span><span className="display mt-2 block text-[clamp(2.2rem,5.5vw,4.5rem)]">{next.name}</span></span>
          <ArrowRight size={44} strokeWidth={1.25} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
        </Link>
      </nav>
    </>
  );
}
