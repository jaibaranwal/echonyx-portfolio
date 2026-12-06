import React from 'react';

/**
 * Reusable split-identity hooded developer SVG character.
 * Left half: bold red filled silhouette (product / UI craft).
 * Right half: deep charcoal + amber technical wireframe (systems / backend craft).
 */
export function HoodedCharacter({
  standalone = false,
  className = '',
  showAura = false,
  revealable = false,
}) {
  const strokeCls = (name) => (revealable ? `char-stroke-draw ${name}` : name);
  const inner = (
    <g className="hood-character">
      {showAura && (
        <g
          className="char-aura"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        >
          <circle cx="150" cy="155" r="136" className={strokeCls('char-draw-aura')} />
          <path d="M18 155h34M248 155h34M150 6v22" className={strokeCls('char-draw-aura')} />
          <path d="M44 62l22 18M256 62l-22 18M44 268l22-18M256 268l-22-18" className={strokeCls('char-draw-aura')} />
        </g>
      )}

      {/* Technical tick marks radiating from center seam */}
      <g
        className="char-ticks"
        fill="none"
        stroke="#FFB23E"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      >
        <path d="M150 48h16M150 74h22M150 100h14M150 152h14M150 178h20M150 226h18" className={strokeCls('char-draw-ticks')} />
      </g>

      {/* Torso / Shoulders */}
      <g className="char-torso">
        {/* Left torso (red filled) */}
        <path
          d="M150 198 L90 212 C62 222 46 254 38 322 L150 322 Z"
          fill="#ED2118"
        />
        <path
          d="M150 198 L90 212 C76 226 68 258 64 322 L150 322 Z"
          fill="#D41A12"
          opacity="0.45"
        />
        {/* Right torso (charcoal + amber wireframe) */}
        <path
          d="M150 198 L210 212 C238 222 254 254 262 322 L150 322 Z"
          fill="#14171D"
        />
        <path
          d="M150 198 L210 212 C238 222 254 254 262 322 L150 322"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-shoulder')}
        />
        {/* Technical wireframe ribs on right shoulder */}
        <g
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        >
          <path d="M168 226h46M168 252h62M168 278h72M192 210v112" className={strokeCls('char-draw-shoulder')} />
        </g>
      </g>

      {/* Outer Hood */}
      <g className="char-hood">
        {/* Left hood silhouette */}
        <path
          d="M150 24 C104 24 68 64 68 122 C68 164 88 192 124 204 L150 206 Z"
          fill="#ED2118"
        />
        {/* Right hood wireframe */}
        <path
          d="M150 24 C196 24 232 64 232 122 C232 164 212 192 176 204 L150 206 Z"
          fill="#121419"
        />
        <path
          d="M150 24 C196 24 232 64 232 122 C232 164 212 192 176 204 L150 206"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-hood')}
        />
        {/* Subtle hood ridge */}
        <path
          d="M150 24 C116 42 92 78 90 124"
          fill="none"
          stroke="#F1EEE6"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M150 24 C184 42 208 78 210 124"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
          className={strokeCls('char-draw-hood')}
        />
      </g>

      {/* Recessed Hood Face Opening */}
      <g className="char-face">
        <path
          d="M150 64 C118 64 96 90 96 126 C96 160 116 184 150 184 Z"
          fill="#101114"
        />
        <path
          d="M150 64 C182 64 204 90 204 126 C204 160 184 184 150 184 Z"
          fill="#0B0C0F"
        />
        <path
          d="M150 64 C182 64 204 90 204 126 C204 160 184 184 150 184"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.88"
          className={strokeCls('char-draw-face')}
        />
        {/* Minimal rectangular eye details */}
        <rect x="115" y="118" width="21" height="7" rx="2" fill="#F1EEE6" className="char-eye-left" />
        <rect
          x="164"
          y="118"
          width="21"
          height="7"
          rx="2"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-eye')}
        />
      </g>

      {/* Hoodie Collar & Drawstrings */}
      <g className="char-drawstrings">
        <path
          d="M114 196 L150 212 L186 196"
          fill="none"
          stroke="#101114"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M150 212 L186 196"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-drawstring')}
        />
        {/* Left drawstring */}
        <path d="M132 204 L129 266" stroke="#F1EEE6" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="126.5" y="264" width="5" height="9" rx="2" fill="#F1EEE6" />
        {/* Right drawstring */}
        <path
          d="M168 204 L171 266"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2.8"
          strokeLinecap="round"
          className={strokeCls('char-draw-drawstring')}
        />
        <rect
          x="168.5"
          y="264"
          width="5"
          height="9"
          rx="2"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.6"
          className={strokeCls('char-draw-drawstring')}
        />
      </g>

      {/* Central Split Seam */}
      <g className="char-seam">
        <line
          x1="150"
          y1="14"
          x2="150"
          y2="328"
          stroke="#FFB23E"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          opacity="0.8"
        />
        <polygon
          points="150,235 158,240 158,250 150,255 142,250 142,240"
          fill="#101114"
          stroke="#FFB23E"
          strokeWidth="1.6"
          className={strokeCls('char-draw-emblem')}
        />
        <circle cx="150" cy="245" r="2.5" fill="#ED2118" />
      </g>
    </g>
  );

  if (standalone) {
    return (
      <svg
        className={`hood-character-svg ${className}`.trim()}
        viewBox="0 0 300 336"
        role="img"
        aria-label="Split red and charcoal hooded developer illustration"
      >
        {inner}
      </svg>
    );
  }

  return inner;
}
