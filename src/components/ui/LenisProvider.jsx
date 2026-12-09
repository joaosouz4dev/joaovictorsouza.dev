import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function LenisProvider({ children }) {
  const location = useLocation();
  const instance = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let active = true;
    import('lenis').then(({ default: Lenis }) => {
      if (active) {
        instance.current = new Lenis({
          autoRaf: true,
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          touchMultiplier: 1.2,
        });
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

  useEffect(() => {
    if (instance.current) instance.current.scrollTo(0, { immediate: true });
    else if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [location.pathname]);

  return children;
}

export default LenisProvider;
