import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { skillGroups, type Tool } from '../data/skills';

/** Projects whose stack names the tool, or a product of it (Vercel Functions counts for Vercel). */
const usedIn = (name: string) =>
  projects.filter((project) => project.stack.some((item) => item === name || item.startsWith(`${name} `) || (name === 'SQL' && item.endsWith('SQL'))));

function ToolLabel({ tool }: { tool: Tool }) {
  return (
    <>
      {tool.path && <svg viewBox="0 0 24 24" className="size-[1.15em] shrink-0 fill-current" aria-hidden><path d={tool.path} /></svg>}
      {tool.name}
    </>
  );
}

export function ToolItem({ tool }: { tool: Tool }) {
  return <li className="inline-flex items-center gap-2.5 whitespace-nowrap"><ToolLabel tool={tool} /></li>;
}

export function Skills() {
  const [selected, setSelected] = useState<string | null>(null);
  const matches = selected ? usedIn(selected) : [];

  return (
    <section id="skills" className="bg-white py-24 lg:py-32" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="display max-w-[16ch] text-[clamp(2.6rem,5.4vw,4.75rem)]">Tools I’ve <em>shipped with</em></h2>
        <p className="mt-6 max-w-[56ch] text-slate">Pick an underlined tool to see the projects I used it in.</p>
        <div className="mt-14 border-b border-line">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-x-12 gap-y-5 border-t border-line py-9 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="text-[1.35rem] font-semibold">{group.title}</h3>
                <p className="mt-1.5 max-w-[38ch] text-slate">{group.note}</p>
              </div>
              <div className="lg:col-span-8">
                <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[1.15rem]">
                  {group.tools.map((tool) => (
                    <li key={tool.name} className="whitespace-nowrap">
                      {usedIn(tool.name).length ? (
                        <button
                          type="button"
                          aria-expanded={selected === tool.name}
                          onClick={() => setSelected((current) => (current === tool.name ? null : tool.name))}
                          className={`inline-flex min-h-11 items-center gap-2.5 underline decoration-1 underline-offset-[7px] transition-colors hover:text-teal ${selected === tool.name ? 'text-teal decoration-teal' : 'decoration-mist'}`}
                        >
                          <ToolLabel tool={tool} />
                        </button>
                      ) : (
                        <span className="inline-flex min-h-11 items-center gap-2.5"><ToolLabel tool={tool} /></span>
                      )}
                    </li>
                  ))}
                </ul>
                <div aria-live="polite">
                  {selected && group.tools.some((tool) => tool.name === selected) && (
                    <p key={selected} className="brief-line mt-5 border-l-2 border-teal pl-5 text-slate">
                      {selected} is in{' '}
                      {matches.map((project, index) => (
                        <span key={project.slug}>
                          {index > 0 && (index === matches.length - 1 ? ' and ' : ', ')}
                          <Link to={`/work/${project.slug}`} className="font-medium text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-teal">{project.name}</Link>
                        </span>
                      ))}.
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
