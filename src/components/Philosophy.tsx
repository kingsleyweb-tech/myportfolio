import { useEffect, useRef, type CSSProperties } from 'react';
import { profile } from '../data/profile';

const lines = profile.philosophy.map((line) => line.split(' '));
const total = lines.flat().length;

/** Each word reaches full strength as the statement scrolls up the screen. */
export function Philosophy() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const update = () => {
      const { top, height } = el.getBoundingClientRect();
      const view = window.innerHeight;
      const progress = (view * 0.88 - top) / (view * 0.38 + height * 0.5);
      el.style.setProperty('--read', String(Math.min(1, Math.max(0, progress))));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  let index = 0;
  return (
    <p ref={ref} className="display text-[clamp(2.3rem,6vw,5.25rem)] leading-[1.1] text-deep">
      {lines.map((words, row) => (
        <span key={row} className={`block ${row === 1 ? 'italic' : ''}`}>
          {words.map((word, i) => (
            <span key={word} className="read-word" style={{ '--start': index++ / total, '--span': 1 / total } as CSSProperties}>
              {word}{i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
