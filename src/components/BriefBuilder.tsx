import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { briefParts, briefs } from '../data/process';

/** Pick a task and see the same five-part outline filled in for it. */
export function BriefBuilder() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const brief = briefs[active];

  async function copy() {
    try {
      await navigator.clipboard.writeText(briefParts.map((part, i) => `${part}: ${brief.lines[i]}`).join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div>
      <div role="group" aria-label="Choose a task" className="flex flex-wrap gap-2">
        {briefs.map((item, index) => (
          <button key={item.task} type="button" aria-pressed={index === active} onClick={() => { setActive(index); setCopied(false); }} className={`min-h-11 rounded-full px-4 font-medium transition-colors ${index === active ? 'bg-deep text-white' : 'text-ink hover:bg-line'}`}>
            {item.task}
          </button>
        ))}
      </div>
      <dl className="mt-6" aria-live="polite">
        {briefParts.map((part, index) => (
          <div key={part} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-b border-line py-4 first:border-t">
            <dt className="display text-[1.5rem] italic text-deep">{part}</dt>
            <dd key={active} className="brief-line sm:min-h-[3.4rem]" style={{ animationDelay: `${index * 60}ms` }}>{brief.lines[index]}</dd>
          </div>
        ))}
      </dl>
      <button type="button" onClick={copy} className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-teal">
        {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
        <span aria-live="polite">{copied ? 'Brief copied' : 'Copy this brief'}</span>
      </button>
    </div>
  );
}
