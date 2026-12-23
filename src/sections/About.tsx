import { Philosophy } from '../components/Philosophy';
import { Reveal } from '../components/Reveal';
import { about, education, experience } from '../data/profile';

export function About() {
  const [lead, ...rest] = about;
  return (
    <section id="about" className="bg-white" aria-labelledby="about-title">
      <div className="wrap py-24 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 id="about-title" className="display text-[clamp(2.6rem,5vw,4.25rem)] lg:col-span-4">About <em>me</em></h2>
          <Reveal className="lg:col-span-8">
            <p className="text-[clamp(1.4rem,2.3vw,1.9rem)] leading-[1.4]">{lead}</p>
            <div className="mt-8 grid gap-8 text-slate md:grid-cols-2">{rest.map((text) => <p key={text.slice(0, 20)}>{text}</p>)}</div>
          </Reveal>
        </div>

        <div id="experience" className="mt-20 grid gap-10 border-t border-line pt-16 lg:mt-28 lg:grid-cols-12 lg:pt-20">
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

        <div id="education" className="mt-12 grid gap-10 border-t border-line pt-16 lg:mt-20 lg:grid-cols-12 lg:pt-20">
          <h2 className="display text-[clamp(2.6rem,5vw,4.25rem)] lg:col-span-4">Education</h2>
          <div className="lg:col-span-8 md:grid md:grid-cols-8 md:gap-8">
            <p className="text-slate md:col-span-2">{education.status}</p>
            <div className="mt-2 md:col-span-6 md:mt-0">
              <h3 className="text-[1.35rem] font-semibold leading-snug">{education.award}</h3>
              <p className="text-slate">{education.school}, {education.place}</p>
            </div>
          </div>
        </div>

        <blockquote className="mt-24 border-t border-line pt-20 text-center lg:mt-32 lg:pt-28">
          <Philosophy />
          <footer className="mt-8 text-slate">How I approach every project</footer>
        </blockquote>
      </div>
    </section>
  );
}
