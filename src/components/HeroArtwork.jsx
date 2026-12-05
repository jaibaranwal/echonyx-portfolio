import React from 'react';

/**
 * Original inline SVG artwork for ECHONYX.
 * The split mask intentionally gives the character two visual identities:
 * product/UI craft on the warm side and systems/backend craft on the dark side.
 */
export default function HeroArtwork() {
  return (
    <svg className="hero-art" viewBox="0 0 620 590" role="img" aria-label="A split red and black hooded builder connecting frontend and backend systems">
      <defs>
        <clipPath id="art-left"><rect x="0" y="0" width="310" height="590" /></clipPath>
        <clipPath id="art-right"><rect x="310" y="0" width="310" height="590" /></clipPath>
        <linearGradient id="hoodRed" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ff3026"/><stop offset="1" stopColor="#aa110c"/></linearGradient>
        <linearGradient id="hoodDark" x1="0" x2="1"><stop stopColor="#151619"/><stop offset="1" stopColor="#333a46"/></linearGradient>
      </defs>
      <g className="art-browser" clipPath="url(#art-left)">
        <rect x="15" y="55" width="270" height="228" rx="12" fill="#e4dfd5"/>
        <path d="M15 67a12 12 0 0 1 12-12h246a12 12 0 0 1 12 12v24H15z" fill="#eb2118"/>
        <circle cx="35" cy="75" r="4" fill="#f5efe5"/><circle cx="50" cy="75" r="4" fill="#f5efe5"/><circle cx="65" cy="75" r="4" fill="#f5efe5"/>
        <rect x="35" y="113" width="132" height="17" fill="#151515"/><rect x="35" y="141" width="124" height="7" fill="#c7bfb0"/><rect x="35" y="155" width="96" height="7" fill="#c7bfb0"/><rect x="35" y="169" width="118" height="7" fill="#c7bfb0"/>
        <rect x="188" y="113" width="66" height="66" fill="#c8c1b4"/><circle cx="236" cy="130" r="9" fill="#ed2118"/><path d="m188 178 24-28 18 17 10-9 14 21z" fill="#181818"/>
        <rect x="35" y="197" width="91" height="25" rx="13" fill="#eb2118"/><circle cx="48" cy="234" r="7" fill="#eb2118"/><circle cx="67" cy="234" r="7" fill="#1a1a1a"/><circle cx="86" cy="234" r="7" fill="#eb7890"/>
      </g>
      <g className="art-terminal" clipPath="url(#art-right)">
        <rect x="335" y="55" width="270" height="228" rx="12" fill="#1e242e"/>
        <path d="M335 67a12 12 0 0 1 12-12h246a12 12 0 0 1 12 12v24H335z" fill="#2b3544"/>
        <circle cx="355" cy="75" r="4" fill="#9ba5b5"/><circle cx="370" cy="75" r="4" fill="#9ba5b5"/><circle cx="385" cy="75" r="4" fill="#9ba5b5"/>
        <g fill="#8993a3" fontFamily="monospace" fontSize="12"><text x="354" y="120">$ bin/phpunit</text><text x="354" y="155">$ curl /api/work_orders</text><text x="354" y="190">$ deploy --production</text></g>
        <g fill="#ffb23f" fontFamily="monospace" fontSize="13"><text x="354" y="139">OK (3,358 tests)</text><text x="354" y="174">HTTP/2 200</text></g>
        <rect className="terminal-cursor" x="354" y="205" width="7" height="15" fill="#ffb23f"/>
      </g>
      <g className="art-connections" fill="none" stroke="#ffb33d" strokeWidth="2" opacity=".9">
        <path d="M310 248V130c0-24 16-40 40-40h34"/><path d="M310 278h-36c-18 0-29 10-29 28v36"/><path d="M310 315h59c21 0 34 12 34 33v32"/><path d="M310 352v98c0 23 18 38 41 38h43"/><circle cx="384" cy="90" r="5" fill="#ffb33d"/><circle cx="245" cy="342" r="5" fill="#ffb33d"/><circle cx="403" cy="380" r="5" fill="#ffb33d"/>
      </g>
      <g className="art-backend" fill="none" stroke="#ffb33d" strokeWidth="2" opacity=".75"><path d="M390 240c84 0 119 44 119 90v148H390"/><path d="M408 260h90M408 282h90M408 304h90M408 326h90M408 348h90M408 370h90M408 392h90M408 414h90"/></g>
      <g className="art-person">
        <path d="M103 566c10-124 58-184 136-196l71-3 71 3c78 12 126 72 136 196z" fill="url(#hoodRed)"/>
        <path d="M310 367v199h207c-10-124-58-184-136-196z" fill="url(#hoodDark)" opacity=".98"/>
        <path d="M310 45c-93 0-145 70-145 171 0 89 43 151 112 168 14 4 24 3 33 0z" fill="#ec2118"/>
        <path d="M310 45c93 0 145 70 145 171 0 89-43 151-112 168-14 4-24 3-33 0z" fill="#121317" stroke="#ffb33d" strokeWidth="2"/>
        <path d="M310 107c-48 0-81 41-81 99 0 56 28 91 81 91z" fill="#141416"/>
        <path d="M310 107c48 0 81 41 81 99 0 56-28 91-81 91z" fill="#0d0e11" stroke="#ffb33d" strokeWidth="1.5"/>
        <path d="M272 203h23" stroke="#f4eee3" strokeWidth="12" strokeLinecap="round"/><path d="M325 203h23" stroke="#ffb33d" strokeWidth="9" strokeLinecap="round"/>
        <path d="M310 300v75" stroke="#ffb33d" strokeWidth="3" strokeDasharray="5 7"/><circle cx="310" cy="380" r="7" fill="#ffb33d"/>
      </g>
      <path d="M310 0v590" stroke="#ffb33d" strokeWidth="1" strokeDasharray="3 8" opacity=".45"/>
    </svg>
  );
}
