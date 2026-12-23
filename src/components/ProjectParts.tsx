import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';

export function ProjectLogo({ project, size = 48 }: { project: Project; size?: number }) {
  if (!project.logo) return null;
  return <img src={project.logo} alt={`${project.name} logo`} width={size} height={size} className="shrink-0 rounded-[22%] object-contain" style={{ width: size, height: size }} loading="lazy" />;
}

export function ProjectLinks({ project, className = '' }: { project: Project; className?: string }) {
  if (!project.links.length) return null;
  return (
    <ul className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`}>
      {project.links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1.5 font-medium" aria-label={`${link.label}: ${project.name} (opens in a new tab)`}>
            <span className="link-line">{link.label}</span>
            <ArrowUpRight size={17} aria-hidden className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
