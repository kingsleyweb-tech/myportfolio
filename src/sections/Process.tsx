import { Reveal } from '../components/Reveal';
import { brief, steps } from '../data/process';
import { aiTools } from '../data/skills';
import { ToolItem } from './Skills';

export function Process() {
  return (
    <section id="process" className="wrap py-24 lg:py-32" aria-labelledby="process-title">
      <div className="grid gap-8 lg:grid-cols-12">
        <h2 id="process-title" className="display text-[clamp(2.6rem,5.4vw,4.75rem)] lg:col-span-6">How I build <em>with AI</em></h2>
        <p className="text-[1.15rem] leading-relaxed lg:col-span-5 lg:col-start-8 lg:pt-4">
          AI is part of how I engineer, and it doesn’t replace understanding the software. It helps me research, write and debug faster. I still decide what gets built, and I read what comes back before it ships.
        </p>
      </div>

      <ol className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t border-ink py-7">
            <span className="display text-[2.4rem] text-teal" aria-hidden>{index + 1}</span>
            <h3 className="mt-3 text-[1.2rem] font-semibold">{step.title}</h3>
            <p className="mt-2 text-slate">{step.text}</p>
          </li>
        ))}
      </ol>

      <Reveal className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="display text-[clamp(2rem,3.4vw,2.9rem)]">A good prompt is a good brief</h3>
          <p className="mt-5 max-w-[48ch] text-slate">
            I write instructions the way I’d brief another engineer. The same outline works for planning a feature, building a screen, fixing a bug, reviewing code or writing tests and documentation.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-medium" aria-label="AI tools I use">{aiTools.map((tool) => <ToolItem key={tool.name} tool={tool} />)}</ul>
        </div>
        <dl className="lg:col-span-6 lg:col-start-7">
          {brief.map((item) => (
            <div key={item.part} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-b border-line py-4 first:border-t">
              <dt className="display text-[1.5rem] italic text-deep">{item.part}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
