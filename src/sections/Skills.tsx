import { skillGroups, type Tool } from '../data/skills';

export function ToolItem({ tool }: { tool: Tool }) {
  return (
    <li className="inline-flex items-center gap-2.5 whitespace-nowrap">
      {tool.path && <svg viewBox="0 0 24 24" className="size-[1.15em] shrink-0 fill-current" aria-hidden><path d={tool.path} /></svg>}
      {tool.name}
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" className="bg-white py-24 lg:py-32" aria-labelledby="skills-title">
      <div className="wrap">
        <h2 id="skills-title" className="display max-w-[16ch] text-[clamp(2.6rem,5.4vw,4.75rem)]">Tools I’ve <em>shipped with</em></h2>
        <p className="mt-6 max-w-[56ch] text-slate">Everything here comes from a project I’ve worked on, so you can find it in the code or in the product.</p>
        <div className="mt-14 border-b border-line">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-x-12 gap-y-5 border-t border-line py-9 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="text-[1.35rem] font-semibold">{group.title}</h3>
                <p className="mt-1.5 max-w-[38ch] text-slate">{group.note}</p>
              </div>
              <ul className="flex flex-wrap gap-x-9 gap-y-4 text-[1.15rem] lg:col-span-8">{group.tools.map((tool) => <ToolItem key={tool.name} tool={tool} />)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
