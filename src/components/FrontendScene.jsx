import React from 'react';

/**
 * Independent Frontend illustration scene for the left cream panel.
 * Anchored toward the right edge (center seam) so portrait crops preserve seam-adjacent UI.
 */
export default function FrontendScene({ className = '', preserveAspectRatio = 'xMaxYMid meet' }) {
  return (
    <svg
      className={`scene-svg scene-svg--front ${className}`.trim()}
      viewBox="0 0 560 440"
      preserveAspectRatio={preserveAspectRatio}
      role="img"
      aria-label="Frontend interface illustration with browser layout, design tokens, typography, toggle control, and mobile preview"
    >
      {/* Browser Window */}
      <g className="art-browser">
        <rect
          x="36"
          y="20"
          width="390"
          height="248"
          rx="10"
          fill="#E4DFD5"
          stroke="rgba(16,17,20,0.12)"
          strokeWidth="1.5"
        />
        {/* Red browser top bar */}
        <path d="M36 30a10 10 0 0 1 10-10h370a10 10 0 0 1 10 10v24H36Z" fill="#ED2118" />
        <circle cx="58" cy="38" r="4.5" fill="#F1EEE6" />
        <circle cx="74" cy="38" r="4.5" fill="#F1EEE6" />
        <circle cx="90" cy="38" r="4.5" fill="#F1EEE6" />

        {/* Content skeleton */}
        <rect x="60" y="80" width="186" height="18" rx="2" fill="#101114" />
        <rect x="60" y="114" width="196" height="8" rx="2" fill="#C2BAB0" />
        <rect x="60" y="130" width="174" height="8" rx="2" fill="#C2BAB0" />
        <rect x="60" y="146" width="190" height="8" rx="2" fill="#C2BAB0" />

        {/* Landscape placeholder card */}
        <rect x="286" y="78" width="114" height="84" rx="4" fill="#CBC3B6" />
        <circle cx="372" cy="99" r="11" fill="#ED2118" />
        <path d="M286 162 L322 126 L350 148 L368 132 L400 162 Z" fill="#181A20" />

        {/* Red pill CTA button */}
        <rect x="60" y="178" width="116" height="34" rx="17" fill="#ED2118" />

        {/* Design colour swatches */}
        <rect x="60" y="230" width="20" height="20" rx="2" fill="#ED2118" />
        <rect x="88" y="230" width="20" height="20" rx="2" fill="#101114" />
        <rect x="116" y="230" width="20" height="20" rx="2" fill="#DF818A" />
        <rect x="144" y="230" width="20" height="20" rx="2" fill="#CFC6B8" />

        {/* Figma-inspired geometric mark */}
        <g
          transform="translate(182, 229)"
          fill="none"
          stroke="#101114"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 1h5v7H5a3.5 3.5 0 0 1 0-7Z" />
          <path d="M10 1h4a3.5 3.5 0 0 1 0 7h-4V1Z" />
          <path d="M5 8h5v7H5a3.5 3.5 0 0 1 0-7Z" />
          <circle cx="13.5" cy="11.5" r="3.5" />
          <path d="M5 15h5v3.5A3.5 3.5 0 1 1 5 15Z" />
        </g>

        {/* Pointer cursor hovering CTA */}
        <g transform="translate(158, 200)">
          <path
            d="M2 2 L2 36 L11 27 L19 39 L24 36 L16 24 L28 24 Z"
            fill="#101114"
            stroke="#F1EEE6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Typography Tile "Aa" */}
      <g className="art-type-tile" transform="translate(36, 294)">
        <rect width="108" height="104" rx="8" fill="#E4DFD5" />
        <text
          x="54"
          y="69"
          textAnchor="middle"
          fill="#101114"
          fontFamily="'Space Grotesk', Arial, sans-serif"
          fontSize="50"
          fontWeight="700"
          letterSpacing="-2"
        >
          Aa
        </text>
      </g>

      {/* Interactive-style Toggle Switch (active red) */}
      <g className="art-toggle" transform="translate(172, 326)">
        <rect width="74" height="38" rx="19" fill="#ED2118" />
        <circle cx="55" cy="19" r="13" fill="#F1EEE6" />
      </g>

      {/* Mobile Phone Mockup anchored near center seam */}
      <g className="art-phone" transform="translate(382, 210)">
        <rect x="0" y="0" width="128" height="222" rx="18" fill="#101114" />
        <rect x="8" y="8" width="112" height="206" rx="12" fill="#F1EEE6" />
        <rect x="8" y="8" width="112" height="38" rx="10" fill="#ED2118" />
        <rect x="8" y="34" width="112" height="12" fill="#ED2118" />
        <rect x="20" y="60" width="88" height="44" rx="4" fill="#E4DFD5" />
        <rect x="20" y="114" width="88" height="44" rx="4" fill="#E4DFD5" />
        <rect x="20" y="172" width="52" height="7" rx="2" fill="#C2BAB0" />
        <rect x="20" y="186" width="76" height="6" rx="2" fill="#DED8CD" />
      </g>
    </svg>
  );
}
