import React from 'react';
import { siteConfig } from '../config/siteConfig.js';

/**
 * ECHONYX hexagonal brand mark with split-identity seam.
 */
export default function BrandMark({ href = '#index', showTagline = true, className = '' }) {
  return (
    <a className={`brand ${className}`.trim()} href={href} aria-label={`${siteConfig.brand.name} home`}>
      <svg className="brand__mark" viewBox="0 0 48 52" aria-hidden="true">
        <path
          d="M24 3 43 14v24L24 49 5 38V14L24 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        <path d="M24 11v30" stroke="currentColor" strokeWidth="2.5" opacity="0.55" />
        <path d="M15 20l9-5v22l-9-5Z" fill="currentColor" opacity="0.22" />
      </svg>
      <span className="brand__wordmark">
        <strong>{siteConfig.brand.name}</strong>
        {showTagline && <small>{siteConfig.brand.tagline}</small>}
      </span>
    </a>
  );
}
