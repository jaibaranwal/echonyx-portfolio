import React, { useId } from 'react';

const SCANLINE_Y_POSITIONS = [
  32, 45, 58, 71, 84, 97, 110, 123, 136, 149, 162,
  175, 188, 201, 214, 227, 240, 253, 266, 279, 292, 305, 318,
];

/**
 * Reusable split-identity hooded developer SVG character.
 * Left half: bold red filled silhouette (frontend / UI craft).
 * Right half: deep charcoal + dense amber technical wireframe (systems / backend craft).
 */
export function HoodedCharacter({
  standalone = false,
  className = '',
  revealable = false,
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `hood-wire-clip-${uid}`;
  const strokeCls = (name) => (revealable ? `char-stroke-draw ${name}` : name);

  const inner = (
    <g className="hood-character">
      <defs>
        {/* Clips right-side horizontal scanlines cleanly to hood + shoulder/torso silhouette */}
        <clipPath id={clipId}>
          <path d="M150 24 C196 24 232 64 232 122 C232 164 212 192 176 204 L150 206 L150 198 L210 212 C238 222 254 254 262 326 L150 326 Z" />
        </clipPath>
      </defs>

      {/* LEFT HALF: Solid Frontend Silhouette */}
      <g className="char-left-solid">
        {/* Left torso */}
        <path
          d="M150 198 L90 212 C62 222 46 254 38 326 L150 326 Z"
          fill="#ED2118"
        />
        <path
          d="M150 198 L90 212 C76 226 68 258 64 326 L150 326 Z"
          fill="#D41A12"
          opacity="0.4"
        />
        {/* Left hood */}
        <path
          d="M150 24 C104 24 68 64 68 122 C68 164 88 192 124 204 L150 206 Z"
          fill="#ED2118"
        />
        <path
          d="M150 24 C116 42 92 78 90 124"
          fill="none"
          stroke="#F1EEE6"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.28"
        />
        {/* Left dark face opening */}
        <path
          d="M150 64 C118 64 96 90 96 126 C96 160 116 184 150 184 Z"
          fill="#101114"
        />
        {/* Left rectangular eye */}
        <rect x="114" y="114" width="24" height="10" rx="3" fill="#F1EEE6" className="char-eye-left" />
        {/* Left collar shadow + drawstring */}
        <path
          d="M114 196 L150 212"
          fill="none"
          stroke="#101114"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path d="M132 204 L132 256" stroke="#F1EEE6" strokeWidth="3" strokeLinecap="round" />
        <circle cx="132" cy="259" r="3.2" fill="#F1EEE6" />
        {/* Left half-hexagon chest emblem */}
        <path
          d="M150 250 L134 259 V277 L150 286 V280 L139 274 V262 L150 256 Z"
          fill="#F1EEE6"
        />
      </g>

      {/* RIGHT HALF: Dark Base Silhouette (visible on emergence before wireframe draws) */}
      <g className="char-right-base">
        <path
          d="M150 64 C182 64 204 90 204 126 C204 160 184 184 150 184 Z"
          fill="#0E1014"
        />
      </g>

      {/* RIGHT HALF: Dense Amber Wireframe Construction */}
      <g className="char-right-wire">
        {/* 1. Central seam tick marks */}
        <g
          className="char-ticks"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
        >
          {[36, 48, 60, 74, 88, 102, 116, 130, 144, 158, 172, 186, 200, 214, 228, 242, 256, 270, 284, 298, 312].map(
            (y, i) => (
              <path
                key={y}
                d={`M150 ${y} h${i % 3 === 0 ? 15 : 9}`}
                className={strokeCls('char-draw-ticks')}
              />
            )
          )}
        </g>

        {/* 2. Clipped horizontal scanlines across right hood & shoulder/torso */}
        <g
          className="char-scanlines"
          clipPath={`url(#${clipId})`}
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.15"
          opacity="0.48"
        >
          {SCANLINE_Y_POSITIONS.map((y) => (
            <line
              key={y}
              x1="150"
              y1={y}
              x2="264"
              y2={y}
              className={strokeCls('char-draw-scanlines')}
            />
          ))}
        </g>

        {/* Keep recessed face dark above scanlines so face stays clean */}
        <path
          d="M150 64 C182 64 204 90 204 126 C204 160 184 184 150 184 Z"
          fill="#0E1014"
        />

        {/* 3. Outer hood arc & inner hood contour */}
        <path
          d="M150 24 C196 24 232 64 232 122 C232 164 212 192 176 204 L150 206"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-hood')}
        />
        <path
          d="M150 24 C184 42 208 78 210 124"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.25"
          strokeLinecap="round"
          opacity="0.52"
          className={strokeCls('char-draw-hood')}
        />

        {/* 4. Inner face outline */}
        <path
          d="M150 64 C182 64 204 90 204 126 C204 160 184 184 150 184"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
          className={strokeCls('char-draw-face')}
        />

        {/* 5. Rectangular right lens & 6. Centre glasses bridge */}
        <rect
          x="162"
          y="114"
          width="24"
          height="10"
          rx="3"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-eye')}
        />
        <path
          d="M150 119 H162"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.75"
          strokeLinecap="round"
          className={strokeCls('char-draw-bridge')}
        />

        {/* 7. Outer right shoulder & 8. Shoulder/torso wireframe ribs */}
        <path
          d="M150 198 L210 212 C238 222 254 254 262 326"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-shoulder')}
        />
        <path
          d="M188 207 C200 242 208 280 212 326"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.58"
          className={strokeCls('char-draw-ribs')}
        />
        <path
          d="M150 296 H196 L204 326"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.62"
          className={strokeCls('char-draw-ribs')}
        />

        {/* 9. Drawstring, collar contour & 10. Drawstring knot */}
        <path
          d="M150 212 L186 196"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-drawstring')}
        />
        <path
          d="M168 204 L168 256"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="2"
          strokeLinecap="round"
          className={strokeCls('char-draw-drawstring')}
        />
        <circle
          cx="168"
          cy="259"
          r="3.2"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.6"
          className={strokeCls('char-draw-drawstring')}
        />

        {/* 11. Right half-hexagon chest emblem + 12. Technical junction */}
        <path
          d="M150 250 L166 259 V277 L150 286"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={strokeCls('char-draw-emblem')}
        />
        <path
          d="M150 256 L161 262 V274 L150 280"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.82"
          className={strokeCls('char-draw-emblem')}
        />
        <path
          d="M176 204 L208 212 M166 268 H182"
          fill="none"
          stroke="#FFB23E"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.55"
          className={strokeCls('char-draw-tech')}
        />
      </g>

      {/* Central vertical dashed split seam */}
      <g className="char-seam">
        <line
          x1="150"
          y1="14"
          x2="150"
          y2="328"
          stroke="rgba(241, 238, 230, 0.55)"
          strokeWidth="1.25"
          strokeDasharray="3.5 4.5"
        />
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
