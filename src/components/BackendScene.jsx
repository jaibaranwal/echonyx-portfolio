import React from 'react';

/**
 * Independent Backend illustration scene for the right dark panel.
 * Anchored toward the left edge (center seam) so portrait crops preserve seam-adjacent systems UI.
 */
export default function BackendScene({ className = '', preserveAspectRatio = 'xMinYMid meet' }) {
  return (
    <svg
      className={`scene-svg scene-svg--back ${className}`.trim()}
      viewBox="0 0 560 440"
      preserveAspectRatio={preserveAspectRatio}
      role="img"
      aria-label="Backend systems illustration with terminal output, amber connectors, server rack, and database cylinder"
    >
      {/* Amber connecting cables from terminal to server & database */}
      <g
        className="art-cables"
        fill="none"
        stroke="#FFB23E"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.78"
      >
        <path d="M210 262 C202 284, 146 288, 138 310" />
        <path d="M446 262 C442 288, 404 292, 394 308" />
      </g>

      {/* Terminal Window */}
      <g className="art-terminal">
        <rect
          x="84"
          y="16"
          width="426"
          height="246"
          rx="10"
          fill="#1D242E"
          stroke="rgba(255,178,62,0.18)"
          strokeWidth="1.5"
        />
        <path d="M84 26a10 10 0 0 1 10-10h406a10 10 0 0 1 10 10v24H84Z" fill="#232B38" />
        <circle cx="106" cy="34" r="4.5" fill="#5D687A" />
        <circle cx="122" cy="34" r="4.5" fill="#5D687A" />
        <circle cx="138" cy="34" r="4.5" fill="#5D687A" />
        <text
          x="168"
          y="38"
          fill="#7D8798"
          fontFamily="'DM Mono', monospace"
          fontSize="11"
          letterSpacing="0.8"
        >
          echonyx-core — zsh
        </text>

        <g fontFamily="'DM Mono', monospace" fontSize="14">
          <text x="110" y="88" fill="#8D97A7">$ npm run build</text>
          <text x="110" y="112" fill="#FFB23E">✓ bundle ready</text>

          <text x="110" y="148" fill="#8D97A7">$ curl /api/health</text>
          <text x="110" y="172" fill="#FFB23E">HTTP/2 200 OK</text>

          <text x="110" y="208" fill="#8D97A7">$ deploy --edge</text>
          <text className="terminal-typed-output" x="248" y="208" fill="#FFB23E">
            → live
          </text>
        </g>

        {/* Blinking amber terminal caret */}
        <rect className="terminal-cursor" x="110" y="222" width="9" height="17" fill="#FFB23E" />
      </g>

      {/* Server Rack */}
      <g className="art-server" transform="translate(46, 310)">
        <rect
          x="0"
          y="0"
          width="154"
          height="116"
          rx="8"
          fill="#161C25"
          stroke="rgba(255,178,62,0.22)"
          strokeWidth="1.2"
        />
        {[12, 38, 64, 90].map((y, idx) => (
          <g key={y}>
            <rect
              x="10"
              y={y}
              width="134"
              height="20"
              rx="4"
              fill="#1E2632"
              stroke="rgba(255,178,62,0.14)"
              strokeWidth="1"
            />
            <circle
              className={idx % 2 === 0 ? 'server-led server-led--pulse' : 'server-led'}
              cx="23"
              cy={y + 10}
              r="3"
              fill={idx === 2 ? '#ED2118' : '#FFB23E'}
            />
            <circle
              cx="35"
              cy={y + 10}
              r="2.5"
              fill={idx === 1 ? '#28A76A' : '#4E5869'}
            />
            <line
              x1="48"
              y1={y + 10}
              x2="104"
              y2={y + 10}
              stroke="#3B4556"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Small container grid badge on top server blade */}
        <g transform="translate(114, 15)" fill="#FFB23E" opacity="0.92">
          <rect x="0" y="5" width="5" height="4" rx="0.8" />
          <rect x="6.5" y="5" width="5" height="4" rx="0.8" />
          <rect x="13" y="5" width="5" height="4" rx="0.8" />
          <rect x="6.5" y="0" width="5" height="4" rx="0.8" />
          <path d="M-1 11 H20 C19 15 15 16.5 9.5 16.5 C4 16.5 0 15 -1 11 Z" />
        </g>
      </g>

      {/* Database Cylinder */}
      <g className="art-database" transform="translate(314, 304)">
        <path
          d="M10 22 V106 C10 116 38 124 72 124 C106 124 134 116 134 106 V22 Z"
          fill="#1A212C"
          stroke="rgba(255,178,62,0.2)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="72"
          cy="22"
          rx="62"
          ry="16"
          fill="#222B38"
          stroke="rgba(255,178,62,0.28)"
          strokeWidth="1.2"
        />
        <path
          d="M10 52 C10 62 38 70 72 70 C106 70 134 62 134 52"
          fill="none"
          stroke="rgba(255,178,62,0.18)"
          strokeWidth="1.2"
        />
        <path
          d="M10 82 C10 92 38 100 72 100 C106 100 134 92 134 82"
          fill="none"
          stroke="rgba(255,178,62,0.18)"
          strokeWidth="1.2"
        />
        {/* Amber database node glyph */}
        <g
          transform="translate(59, 66)"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        >
          <ellipse cx="13" cy="5" rx="10" ry="3.5" />
          <path d="M3 5v11c0 2 4.5 3.5 10 3.5s10-1.5 10-3.5V5" />
          <path d="M3 10.5c0 2 4.5 3.5 10 3.5s10-1.5 10-3.5" />
        </g>
      </g>
    </svg>
  );
}
