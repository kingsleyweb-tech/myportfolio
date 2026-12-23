import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { Shot } from '../components/Shot';
import { byTier, findProject } from '../data/projects';
import { RouteDemo } from './RouteDemo';
import { interests } from '../data/interests';

export function Explorations() {
  return (
    <section id="explorations" className="on-dark bg-ink py-24 text-white lg:py-32" aria-labelledby="explorations-title">
      <div className="wrap">
        <h2 id="explorations-title" className="display max-w-[15ch] text-[clamp(2.6rem,5.4vw,4.75rem)]">Built to find out <em>how it works</em></h2>
        <p className="mt-6 max-w-[58ch] text-mist">Some projects exist because I wanted an answer. These three are small on purpose, and each one taught me more than a tutorial could.</p>
        <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-3">
          {byTier('exploration').map((project, index) => (
            <Reveal key={project.slug} delay={index * 90}>
              <article className="group relative">
                <Shot project={project} sizes="(min-width: 768px) 30vw, 92vw" />
                <h3 className="display mt-6 text-[1.75rem]">
                  <Link to={`/work/${project.slug}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{project.name}</Link>
                </h3>
                <p className="mt-3 text-mist">{project.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <RouteDemo />

        <h3 className="display mt-28 text-[clamp(2rem,3.6vw,3rem)]">What I keep coming back to</h3>
        <p className="mt-4 max-w-[58ch] text-mist">I’m still learning in all of these. Each question led to something I made.</p>
        <ul className="mt-10 border-b border-white/15">
          {interests.map((interest) => (
            <li key={interest.area} className="group relative grid gap-x-8 gap-y-1 border-t border-white/15 py-5 md:grid-cols-12 md:items-baseline">
              <p className="display text-[clamp(1.5rem,2.4vw,2rem)] transition-colors duration-300 group-hover:text-tide md:col-span-4">{interest.area}</p>
              <p className="text-mist transition-colors duration-300 group-hover:text-white md:col-span-5">{interest.question}</p>
              <p className="md:col-span-3 md:text-right">
                <Link to={`/work/${interest.slug}`} className="font-medium underline decoration-white/30 underline-offset-[6px] after:absolute after:inset-0 group-hover:decoration-tide">{findProject(interest.slug)?.name}</Link>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
