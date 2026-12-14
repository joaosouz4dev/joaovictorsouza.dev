import React, { useContext, useLayoutEffect, useRef } from 'react';
import { ScrollInstance } from './LenisProvider';

export default function Modal({ label, onClose, returnFocusRef, className, children }) {
  const ref = useRef(null);
  const scroll = useContext(ScrollInstance);

  useLayoutEffect(() => {
    const dialog = ref.current;
    const trigger = returnFocusRef.current;
    const overflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    scroll?.current?.stop();
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = overflow;
      scroll?.current?.start();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [returnFocusRef, scroll]);

  return (
    <dialog data-lenis-prevent="" ref={ref} aria-label={label} className={className}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX >= rect.right ||
            event.clientY < rect.top || event.clientY >= rect.bottom) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
