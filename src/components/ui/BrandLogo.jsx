import React from 'react';

export default function BrandLogo({ className }) {
  return (
    <span aria-hidden="true" className={className}>
      <img src="/assets/images/jvs-light.png" alt="" width="400" height="204" className="h-full w-full object-contain dark:hidden" />
      <img src="/assets/images/jvs-dark.png" alt="" width="400" height="204" className="hidden h-full w-full object-contain dark:block" />
    </span>
  );
}
