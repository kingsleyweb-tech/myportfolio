import { useInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Fades content in as it scrolls into view. The server-rendered page is always
 * fully visible: only content below the fold is hidden, and only once React runs.
 */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const below = ref.current && ref.current.getBoundingClientRect().top > window.innerHeight;
    if (below && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) setArmed(true);
  }, []);

  const state = armed ? (inView ? 'reveal-shown' : 'reveal-hidden') : '';
  return (
    <div ref={ref} className={`${state} ${className}`} style={armed && delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
