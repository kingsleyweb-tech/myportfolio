import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor } from '../lib/seo';

/** Keeps the title current and moves to the right place after navigation. */
export function usePageEffects() {
  const { pathname, hash, key } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    document.title = metaFor(pathname).title;
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (!first.current) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    first.current = false;
  }, [pathname, hash, key]);
}
