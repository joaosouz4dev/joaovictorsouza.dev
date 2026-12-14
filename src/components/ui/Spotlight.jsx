import React from 'react';
import { cn } from '../../lib/cn';

export function Spotlight({ className, glowClassName, fill = 'rgba(168,85,247,0.25)' }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 overflow-hidden',
        className,
      )}
    >
      <div
        className={cn(
          'absolute left-1/2 top-0 h-[80%] w-[120%] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-50 blur-3xl',
          glowClassName,
        )}
        style={{
          background: `radial-gradient(ellipse at center, ${fill}, transparent 65%)`,
        }}
      />
    </div>
  );
}

export default Spotlight;
