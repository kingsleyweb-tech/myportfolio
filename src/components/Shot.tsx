import type { Project } from '../data/projects';

/** Project screenshot. Every capture is 1600 by 1000. */
export function Shot({ project, sizes, eager = false }: { project: Project; sizes: string; eager?: boolean }) {
  if (!project.image) return null;
  const base = `/work/${project.image}`;
  return (
    <div className="overflow-hidden rounded-[6px] border border-line bg-white">
      <img
        src={`${base}-1600.webp`}
        srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
        sizes={sizes}
        width={1600}
        height={1000}
        alt={project.imageAlt ?? ''}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
      />
    </div>
  );
}
