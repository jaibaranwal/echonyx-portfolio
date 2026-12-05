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
}) {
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
          <circle cx="150" cy="155" r="136" className="char-stroke-draw char-draw-aura" />
          <path d="M18 155h34M248 155h34M150 6v22" className="char-stroke-draw char-draw-aura" />
          <path d="M44 62l22 18M256 62l-22 18M44 268l22-18M256 268l-22-18" className="char-stroke-draw char-draw-aura" />
        </g>
      )}

      {/* Technical tick marks radiating from center seam (visible in Hood Reveal) */}
      <g
        className="char-ticks"
        fill="none"
        stroke="#FFB23E"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      >
        <path d="M150 48h16M150 74h22M150 100h14M150 152h14M150 178h20M150 226h18" className="char-stroke-draw char-draw-ticks" />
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
          className="char-stroke-draw char-draw-shoulder"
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
          <path d="M168 226h46M168 252h62M168 278h72M192 210v112" className="char-stroke-draw char-draw-shoulder" />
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
          className="char-stroke-draw char-draw-hood"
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
          className="char-stroke-draw char-draw-hood"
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
          className="char-stroke-draw char-draw-face"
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
          className="char-stroke-draw char-draw-eye"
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
          className="char-stroke-draw char-draw-drawstring"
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
          className="char-stroke-draw char-draw-drawstring"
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
          className="char-stroke-draw char-draw-drawstring"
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

/**
 * Hero composition combining Frontend (browser + mobile UI),
 * Backend (terminal + server rack), technical connector paths,
 * and the central HoodedCharacter.
 */
export default function HeroArtwork() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 840 450"
      role="img"
      aria-label="Frontend browser and mobile interface on the left, backend terminal and server on the right, connected through a split red and charcoal hooded developer"
    >
      {/* Technical connector lines linking character to both halves */}
      <g className="art-connections" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Left frontend connectors */}
        <path
          className="hero-draw-line"
          d="M352 215 H295 V142 H268"
          stroke="#ED2118"
          opacity="0.7"
        />
        <path
          className="hero-draw-line"
          d="M342 308 H220 V336 H134"
          stroke="#ED2118"
          opacity="0.6"
        />
        <circle cx="268" cy="142" r="4" fill="#ED2118" className="hero-node" />
        <circle cx="134" cy="336" r="4" fill="#ED2118" className="hero-node" />

        {/* Right backend connectors */}
        <path
          className="hero-draw-line"
          d="M488 215 H545 V142 H572"
          stroke="#FFB23E"
          opacity="0.85"
        />
        <path
          className="hero-draw-line"
          d="M498 308 H618 V336 H684"
          stroke="#FFB23E"
          opacity="0.8"
        />
        <circle cx="572" cy="142" r="4" fill="#FFB23E" className="hero-node" />
        <circle cx="684" cy="336" r="4" fill="#FFB23E" className="hero-node" />
      </g>

      {/* LEFT: Frontend Browser Window */}
      <g className="art-browser">
        <rect
          x="18"
          y="34"
          width="250"
          height="194"
          rx="10"
          fill="#E4DFD5"
          stroke="rgba(16,17,20,0.14)"
          strokeWidth="1.5"
        />
        <path d="M18 44a10 10 0 0 1 10-10h230a10 10 0 0 1 10 10v22H18Z" fill="#ED2118" />
        <circle cx="36" cy="51" r="4" fill="#F1EEE6" />
        <circle cx="50" cy="51" r="4" fill="#F1EEE6" />
        <circle cx="64" cy="51" r="4" fill="#F1EEE6" />
        <rect x="86" y="47" width="108" height="8" rx="4" fill="rgba(241,238,230,0.28)" />

        {/* UI Skeleton Content */}
        <rect x="34" y="84" width="118" height="14" rx="2" fill="#101114" />
        <rect x="34" y="108" width="104" height="7" rx="2" fill="#C2BAB0" />
        <rect x="34" y="121" width="84" height="7" rx="2" fill="#C2BAB0" />
        <rect x="34" y="134" width="96" height="7" rx="2" fill="#C2BAB0" />

        {/* Image placeholder */}
        <rect x="168" y="84" width="82" height="68" rx="4" fill="#CBC3B6" />
        <circle cx="228" cy="102" r="9" fill="#ED2118" />
        <path d="M168 152 L194 124 L214 140 L226 128 L250 152 Z" fill="#181A20" />

        {/* CTA pill + colour swatches */}
        <rect x="34" y="164" width="84" height="22" rx="11" fill="#ED2118" />
        <rect x="48" y="172" width="56" height="5" rx="2.5" fill="#F1EEE6" />
        <circle cx="42" cy="204" r="6.5" fill="#ED2118" />
        <circle cx="61" cy="204" r="6.5" fill="#101114" />
        <circle cx="80" cy="204" r="6.5" fill="#FFB23E" />
      </g>

      {/* LEFT SECONDARY: Compact Mobile Phone UI */}
      <g className="art-phone">
        <rect
          x="26"
          y="248"
          width="108"
          height="168"
          rx="14"
          fill="#101114"
        />
        <rect x="32" y="258" width="96" height="148" rx="9" fill="#F1EEE6" />
        <rect x="64" y="263" width="32" height="3.5" rx="2" fill="#C5BDB0" />
        <rect x="40" y="276" width="80" height="34" rx="5" fill="#ED2118" />
        <rect x="48" y="286" width="44" height="6" rx="2" fill="#F1EEE6" />
        <rect x="48" y="297" width="28" height="4" rx="2" fill="rgba(241,238,230,0.65)" />
        <rect x="40" y="320" width="80" height="40" rx="5" fill="#E1DBD0" />
        <rect x="48" y="330" width="52" height="6" rx="2" fill="#101114" />
        <rect x="48" y="342" width="38" height="5" rx="2" fill="#8C867B" />
        <rect x="40" y="370" width="80" height="22" rx="11" fill="#101114" />
        <circle cx="80" cy="381" r="3" fill="#FFB23E" />
      </g>

      {/* RIGHT: Backend Terminal Window */}
      <g className="art-terminal">
        <rect
          x="572"
          y="34"
          width="250"
          height="194"
          rx="10"
          fill="#1D242E"
          stroke="rgba(255,178,62,0.22)"
          strokeWidth="1.5"
        />
        <path d="M572 44a10 10 0 0 1 10-10h230a10 10 0 0 1 10 10v22H572Z" fill="#28313F" />
        <circle cx="590" cy="51" r="4" fill="#6F7A8C" />
        <circle cx="604" cy="51" r="4" fill="#6F7A8C" />
        <circle cx="618" cy="51" r="4" fill="#6F7A8C" />
        <text x="646" y="55" fill="#8E99AA" fontFamily="'DM Mono', monospace" fontSize="9.5" letterSpacing="1">
          echonyx-core — zsh
        </text>

        <g fontFamily="'DM Mono', monospace" fontSize="11.5">
          <text x="590" y="94" fill="#9AA4B4">$ npm run build</text>
          <text x="590" y="114" fill="#FFB23E">✓ bundle ready</text>
          <text x="590" y="140" fill="#9AA4B4">$ curl /api/health</text>
          <text x="590" y="160" fill="#FFB23E">HTTP/2 200 OK</text>
          <text x="590" y="186" fill="#9AA4B4">$ deploy --edge</text>
        </g>
        <rect className="terminal-cursor" x="590" y="198" width="8" height="14" fill="#FFB23E" />
      </g>

      {/* RIGHT SECONDARY: Server / Database Stack */}
      <g className="art-server">
        <rect
          x="684"
          y="248"
          width="134"
          height="168"
          rx="10"
          fill="#161B23"
          stroke="rgba(255,178,62,0.3)"
          strokeWidth="1.5"
        />
        {[264, 314, 364].map((y, idx) => (
          <g key={y}>
            <rect
              x="696"
              y={y}
              width="110"
              height="36"
              rx="5"
              fill="#1D242E"
              stroke="rgba(255,178,62,0.22)"
              strokeWidth="1"
            />
            <circle cx="710" cy={y + 18} r="3.5" fill={idx === 1 ? '#ED2118' : '#FFB23E'} />
            <line x1="724" y1={y + 14} x2="788" y2={y + 14} stroke="#5E697A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="724" y1={y + 23} x2="768" y2={y + 23} stroke="#3D4655" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* CENTER: Hooded Developer Character (scaled proportionally) */}
      <g className="art-person" transform="translate(270, 88)">
        <HoodedCharacter />
      </g>
    </svg>
  );
}
