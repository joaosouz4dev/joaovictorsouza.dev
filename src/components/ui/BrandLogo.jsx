import React from 'react';

export default function BrandLogo({ className = '' }) {
  return <span aria-hidden="true" className={`brand-logo ${className}`} />;
}
