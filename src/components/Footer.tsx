import { profile } from '../data/profile';
import { Wordmark } from './Monogram';

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-10 text-mist">
      <div className="wrap">
        <div className="flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-white"><Wordmark /></p>
          <p className="mt-3 text-[0.95rem]">Designed and developed by Kingsley Anaab, also known as Anaab Kingsley and Anaab Technologies.</p>
        </div>
        <ul className="flex gap-7 text-white">
          <li><a className="link-line" href={profile.github} target="_blank" rel="noopener noreferrer me">GitHub</a></li>
          <li><a className="link-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer me">LinkedIn</a></li>
        </ul>
        </div>
      </div>
    </footer>
  );
}
