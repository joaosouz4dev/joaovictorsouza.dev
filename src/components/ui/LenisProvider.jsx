import React, { createContext, useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Cada página monta um novo layout. Guarde apenas as últimas posições da sessão.
const positions = new Map();
export const ScrollInstance = createContext(null);

export function LenisProvider({ children }) {
  const location = useLocation();
  const instance = useRef(null);
  const previous = useRef(null);
  const navigation = useNavigationType();

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let active = true;
    import('lenis').then(({ default: Lenis }) => {
      if (active) {
        instance.current = new Lenis({
          autoRaf: true,
          duration: 0.68,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          touchMultiplier: 1.2,
        });
        if (document.querySelector('dialog[open]')) instance.current.stop();
      }
    }).catch(() => {
      // A rolagem nativa continua disponível se o módulo opcional falhar.
    });

    return () => {
      active = false;
      instance.current?.destroy();
      instance.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const { key, hash, pathname, search } = location;
    const prior = previous.current;
    const saved = navigation === 'POP' ? positions.get(key) : undefined;
    const queryOnly = prior?.pathname === pathname && prior.hash === hash && prior.search !== search;
    const anchor = hash && document.getElementById(hash.slice(1));
    previous.current = location;

    if (saved !== undefined) {
      window.scrollTo(0, saved);
    } else if (!queryOnly) {
      if (anchor) {
        anchor.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo(0, 0);
        if (navigation === 'PUSH') document.getElementById('main-content')?.focus({ preventScroll: true });
      }
    }

    const restoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      positions.set(key, window.scrollY);
      if (positions.size > 100) positions.delete(positions.keys().next().value);
      window.history.scrollRestoration = restoration;
    };
  }, [location, navigation]);

  return <ScrollInstance.Provider value={instance}>{children}</ScrollInstance.Provider>;
}

export default LenisProvider;
