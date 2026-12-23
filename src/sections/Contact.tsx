import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section id="contact" className="on-dark bg-ink pb-24 pt-24 text-white lg:pt-36" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="display max-w-[13ch] text-[clamp(3rem,8vw,7.25rem)]">Have something <em>worth building?</em></h2>
        <p className="mt-8 max-w-[54ch] text-[1.15rem] text-mist">I’m glad to hear about jobs, collaborations, interesting projects, or a technical question you’d like to talk through.</p>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${profile.email}`} className="link-line break-all text-[clamp(1.2rem,3vw,2.1rem)] font-medium">{profile.email}</a>
          <button type="button" onClick={copyEmail} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 font-medium transition-colors hover:border-white">
            {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
            <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
          </button>
        </div>
        <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-[1.1rem]">
          <li><a href={profile.phoneHref} className="link-line">{profile.phoneDisplay}</a></li>
          {([['WhatsApp', profile.whatsapp], ['LinkedIn', profile.linkedin], ['GitHub', profile.github]] as const).map(([label, href]) => (
            <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5"><span className="link-line">{label}</span><ArrowUpRight size={17} aria-hidden /></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
