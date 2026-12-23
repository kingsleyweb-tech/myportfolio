import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wordmark } from './Monogram';

const nav = [
  ['About', '/#about'],
  ['Experience', '/#experience'],
  ['Education', '/#education'],
  ['Work', '/#work'],
  ['Skills', '/#skills'],
  ['Process', '/#process'],
  ['Contact', '/#contact'],
] as const;

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const overHero = pathname === '/' && !scrolled && !open;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia('(min-width: 1024px)');
    const close = () => setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overHero ? 'on-dark bg-ink text-white' : 'border-b border-line bg-paper text-ink'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <div className="wrap flex h-[4.5rem] items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Kingsley Anaab, home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-9 text-[0.975rem]">
            {nav.map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="py-2 opacity-85 transition-opacity hover:opacity-100 hover:underline hover:underline-offset-[7px]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button ref={toggle} type="button" className="-mr-3 grid size-12 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((value) => !value)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper text-ink lg:hidden">
          <ul className="wrap py-6">
            {nav.map(([label, to]) => (
              <li key={to} className="border-b border-line">
                <Link to={to} onClick={() => setOpen(false)} className="display block py-4 text-4xl">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
