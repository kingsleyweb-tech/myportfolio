import { Reveal } from '../components/Reveal';
import { about, education, experience, profile } from '../data/profile';

export function About() {
  const [lead, ...rest] = about;
  return (
    <section id="about" className="wrap py-24 lg:py-32" aria-labelledby="about-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 id="about-title" className="display text-[clamp(2.6rem,5vw,4.25rem)] lg:col-span-4">About <em>me</em></h2>
        <Reveal className="lg:col-span-8">
          <p className="text-[clamp(1.4rem,2.3vw,1.9rem)] leading-[1.4]">{lead}</p>
          <div className="mt-8 grid gap-8 text-slate md:grid-cols-2">{rest.map((text) => <p key={text.slice(0, 20)}>{text}</p>)}</div>
        </Reveal>
      </div>
      <Reveal>
        <blockquote className="my-24 border-y border-line py-16 text-center lg:my-32 lg:py-24">
          <p className="display text-[clamp(2.3rem,6vw,5.25rem)] leading-[1.1] text-deep">
            {profile.philosophy.map((line, index) => <span key={line} className={`block ${index === 1 ? 'italic' : ''}`}>{line}</span>)}
          </p>
          <footer className="mt-8 text-slate">How I approach every project</footer>
        </blockquote>
      </Reveal>

      <div id="experience" className="grid gap-10 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)] lg:col-span-4">Experience</h2>
        <ol className="lg:col-span-8">
          {experience.map((role) => (
            <li key={role.period} className="border-t border-line py-8 first:border-t-0 first:pt-2 md:grid md:grid-cols-8 md:gap-8">
              <p className="text-slate md:col-span-2">{role.period}</p>
              <div className="mt-2 md:col-span-6 md:mt-0">
                <h3 className="text-[1.35rem] font-semibold leading-snug">{role.title}</h3>
                <p className="text-slate">{role.place}</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-teal">{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
                {role.tools && <p className="mt-5 text-slate">{role.tools.join(', ')}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-16 grid gap-10 border-t border-line pt-16 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)] lg:col-span-4">Education</h2>
        <div className="lg:col-span-8 md:grid md:grid-cols-8 md:gap-8">
          <p className="text-slate md:col-span-2">{education.status}</p>
          <div className="mt-2 md:col-span-6 md:mt-0">
            <h3 className="text-[1.35rem] font-semibold leading-snug">{education.award}</h3>
            <p className="text-slate">{education.school}, {education.place}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
