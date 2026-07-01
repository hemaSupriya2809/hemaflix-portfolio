"use client";

/**
 * Custom themed SVG illustrations for each project poster.
 * Designed to match the theatre color palette (pink/cyan/gold on dark).
 * No external images — avoids copyright issues, scales perfectly,
 * loads instantly, and matches the cinematic aesthetic.
 */

// 01 — Border Alert System Using GPS
export function GpsIllustration() {
  return (
    <svg viewBox="0 0 320 175" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="gpsGlow" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="#FF4F87" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF4F87" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="75" r="90" fill="url(#gpsGlow)" />
      {/* radar rings */}
      <circle cx="160" cy="80" r="55" fill="none" stroke="#FF4F87" strokeOpacity="0.25" strokeWidth="1" />
      <circle cx="160" cy="80" r="36" fill="none" stroke="#FF4F87" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="160" cy="80" r="18" fill="none" stroke="#FF4F87" strokeOpacity="0.5" strokeWidth="1" />
      {/* grid lines (map-like) */}
      <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
        <line x1="0" y1="40" x2="320" y2="40" />
        <line x1="0" y1="110" x2="320" y2="110" />
        <line x1="80" y1="0" x2="80" y2="175" />
        <line x1="240" y1="0" x2="240" y2="175" />
      </g>
      {/* dashed border boundary */}
      <path d="M20 130 Q160 165 300 130" stroke="#F5C65B" strokeWidth="1.5" strokeDasharray="6 5" fill="none" opacity="0.6" />
      {/* satellite */}
      <g transform="translate(225,38)">
        <rect x="-3" y="-3" width="6" height="10" rx="1" fill="#F8FAFC" />
        <rect x="-14" y="-1" width="9" height="5" rx="1" fill="#F8FAFC" opacity="0.85" />
        <rect x="5" y="-1" width="9" height="5" rx="1" fill="#F8FAFC" opacity="0.85" />
        <line x1="0" y1="6" x2="0" y2="16" stroke="#F8FAFC" strokeWidth="1" opacity="0.6" />
      </g>
      {/* signal dashes from satellite to pin */}
      <path d="M218 50 L172 70" stroke="#00D9FF" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.7" />
      {/* GPS pin */}
      <g transform="translate(160,68)">
        <path d="M0 -22 C11 -22 20 -13 20 -2 C20 13 0 30 0 30 C0 30 -20 13 -20 -2 C-20 -13 -11 -22 0 -22 Z" fill="#FF4F87" opacity="0.92" />
        <circle cx="0" cy="-2" r="7" fill="#08090D" />
      </g>
      {/* pulse dot at base */}
      <circle cx="160" cy="98" r="3" fill="#F5C65B" />
      <circle cx="160" cy="98" r="8" fill="none" stroke="#F5C65B" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

// 02 — IngrediMatch
export function RecipeIllustration() {
  return (
    <svg viewBox="0 0 320 175" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="recipeGlow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="80" r="90" fill="url(#recipeGlow)" />
      {/* plate */}
      <circle cx="160" cy="88" r="46" fill="none" stroke="#F8FAFC" strokeOpacity="0.18" strokeWidth="6" />
      <circle cx="160" cy="88" r="46" fill="none" stroke="#00D9FF" strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="160" cy="88" r="33" fill="none" stroke="#F8FAFC" strokeOpacity="0.1" strokeWidth="1" />
      {/* steam */}
      <g stroke="#F8FAFC" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M142 50 Q138 38 144 30 Q150 22 145 12" />
        <path d="M160 48 Q156 36 162 28 Q168 20 163 10" />
        <path d="M178 50 Q174 38 180 30 Q186 22 181 12" />
      </g>
      {/* fork */}
      <g transform="translate(122,68)" stroke="#F5C65B" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <line x1="0" y1="0" x2="0" y2="38" />
        <line x1="-5" y1="0" x2="-5" y2="14" />
        <line x1="5" y1="0" x2="5" y2="14" />
        <line x1="0" y1="0" x2="0" y2="14" />
        <path d="M-6 14 Q0 18 6 14" />
      </g>
      {/* knife */}
      <g transform="translate(198,68)" fill="#F5C65B">
        <path d="M-3 0 L3 0 L3 24 Q3 30 0 38 Q-3 30 -3 24 Z" opacity="0.95" />
      </g>
      {/* ingredient dots circling the plate */}
      <g>
        <circle cx="160" cy="34" r="4" fill="#FF4F87" />
        <circle cx="198" cy="50" r="3.5" fill="#F5C65B" />
        <circle cx="122" cy="50" r="3.5" fill="#FF4F87" opacity="0.8" />
        <circle cx="206" cy="100" r="3" fill="#00D9FF" />
        <circle cx="114" cy="100" r="3" fill="#F5C65B" opacity="0.7" />
      </g>
    </svg>
  );
}

// 03 — Decentralized Environmental Monitoring
export function EnvironmentIllustration() {
  return (
    <svg viewBox="0 0 320 175" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="envGlow" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#F5C65B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F5C65B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="envSphere" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0c1a30" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="80" r="90" fill="url(#envGlow)" />
      {/* globe */}
      <circle cx="160" cy="80" r="44" fill="url(#envSphere)" stroke="#00D9FF" strokeOpacity="0.5" strokeWidth="1" />
      {/* lat/long lines */}
      <g stroke="#F8FAFC" strokeOpacity="0.22" strokeWidth="0.8" fill="none">
        <ellipse cx="160" cy="80" rx="44" ry="16" />
        <ellipse cx="160" cy="80" rx="44" ry="30" />
        <ellipse cx="160" cy="80" rx="16" ry="44" />
        <ellipse cx="160" cy="80" rx="30" ry="44" />
      </g>
      {/* continents (abstract blobs) */}
      <g fill="#F5C65B" opacity="0.55">
        <path d="M140 60 Q150 54 160 60 Q166 66 158 72 Q146 74 140 66 Z" />
        <path d="M168 92 Q180 88 188 96 Q186 106 174 106 Q166 100 168 92 Z" />
      </g>
      {/* orbiting data nodes */}
      <g>
        <circle cx="160" cy="18" r="3.5" fill="#FF4F87" />
        <circle cx="222" cy="80" r="3" fill="#00D9FF" />
        <circle cx="160" cy="142" r="3" fill="#F5C65B" />
        <circle cx="98" cy="80" r="3" fill="#FF4F87" opacity="0.8" />
      </g>
      <g stroke="#00D9FF" strokeOpacity="0.3" strokeWidth="0.8" strokeDasharray="2 4" fill="none">
        <ellipse cx="160" cy="80" rx="62" ry="62" />
      </g>
      {/* pollution/signal bars bottom */}
      <g fill="#FF4F87" opacity="0.8">
        <rect x="60" y="140" width="5" height="14" rx="1" />
        <rect x="70" y="132" width="5" height="22" rx="1" />
        <rect x="80" y="124" width="5" height="30" rx="1" opacity="0.6" />
      </g>
      <g fill="#00D9FF" opacity="0.8">
        <rect x="245" y="136" width="5" height="18" rx="1" />
        <rect x="255" y="126" width="5" height="28" rx="1" />
        <rect x="265" y="142" width="5" height="12" rx="1" opacity="0.6" />
      </g>
    </svg>
  );
}

// 04 — Life Guard AI
export function HealthAiIllustration() {
  return (
    <svg viewBox="0 0 320 175" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="healthGlow" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#FF4F87" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FF4F87" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="80" r="95" fill="url(#healthGlow)" />
      {/* heart */}
      <path
        d="M160 110 C120 84 96 62 96 38 C96 18 112 6 130 6 C144 6 156 14 160 26 C164 14 176 6 190 6 C208 6 224 18 224 38 C224 62 200 84 160 110 Z"
        fill="#FF4F87"
        opacity="0.92"
        transform="translate(0,8) scale(0.95)"
      />
      {/* ECG pulse line through heart */}
      <polyline
        points="90,80 120,80 130,60 140,100 150,68 160,80 230,80"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* smartwatch ring around */}
      <circle cx="160" cy="80" r="68" fill="none" stroke="#00D9FF" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
      {/* corner data ticks */}
      <g fill="#00D9FF">
        <circle cx="64" cy="40" r="2.5" opacity="0.8" />
        <circle cx="256" cy="40" r="2.5" opacity="0.8" />
        <circle cx="64" cy="130" r="2.5" opacity="0.6" />
        <circle cx="256" cy="130" r="2.5" opacity="0.6" />
      </g>
      {/* alert pulse ring */}
      <circle cx="160" cy="80" r="40" fill="none" stroke="#F5C65B" strokeOpacity="0.4" strokeWidth="1" />
    </svg>
  );
}

// 05 — Coming Soon
export function ComingSoonIllustration() {
  return (
    <svg viewBox="0 0 320 175" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="soonGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#FF4F87" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FF4F87" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="80" r="90" fill="url(#soonGlow)" />
      <g stroke="#F8FAFC" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 6">
        <circle cx="160" cy="80" r="50" fill="none" />
        <circle cx="160" cy="80" r="30" fill="none" />
      </g>
      <line x1="140" y1="80" x2="180" y2="80" stroke="#F8FAFC" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      <line x1="160" y1="60" x2="160" y2="100" stroke="#F8FAFC" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function getProjectIllustration(id: number) {
  switch (id) {
    case 1: return <GpsIllustration />;
    case 2: return <RecipeIllustration />;
    case 3: return <EnvironmentIllustration />;
    case 4: return <HealthAiIllustration />;
    default: return <ComingSoonIllustration />;
  }
}
