import React from 'react';

export default function BrandMark() {
  return (
    <a className="brand" href="#index" aria-label="Echonyx home">
      <svg className="brand__mark" viewBox="0 0 48 52" aria-hidden="true">
        <path d="M24 3 43 14v24L24 49 5 38V14L24 3Z" fill="none" stroke="currentColor" strokeWidth="6" />
        <path d="M24 12v28" stroke="currentColor" strokeWidth="3" opacity=".45" />
      </svg>
      <span className="brand__wordmark"><strong>ECHONYX</strong><small>BUILDING WHAT'S NEXT</small></span>
    </a>
  );
}
