import React from 'react';

// Mantenha compatibilidade com as chamadas antigas sem enviar parâmetros de animação ao DOM.
export const RevealOnScroll = React.forwardRef(function RevealOnScroll(
  { children, className, as: Tag = 'div', delay: _delay, preset: _preset, stagger: _stagger, ...props },
  ref,
) {
  return <Tag ref={ref} className={className} {...props}>{children}</Tag>;
});

export const RevealItem = RevealOnScroll;
export const RevealGroup = RevealOnScroll;

export default RevealOnScroll;
