import React from 'react';

/**
 * 18 bespoke bioluminescent woodland illustrations for the Enchanted Forest theme.
 */
export const FOREST_CARDS = [
  {
    name: 'Glowing Fern',
    bg: '#102a29',
    render: () => (
      <g>
        <path d="M60 96C56 70 58 44 68 24" fill="none" stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="46" cy="76" rx="13" ry="5" fill="#10b981" transform="rotate(-18 46 76)" />
        <ellipse cx="74" cy="72" rx="13" ry="5" fill="#10b981" transform="rotate(18 74 72)" />
        <ellipse cx="48" cy="58" rx="12" ry="4.5" fill="#34d399" transform="rotate(-18 48 58)" />
        <ellipse cx="74" cy="54" rx="12" ry="4.5" fill="#34d399" transform="rotate(18 74 54)" />
        <ellipse cx="52" cy="40" rx="10" ry="4" fill="#6ee7b7" transform="rotate(-18 52 40)" />
        <ellipse cx="74" cy="38" rx="10" ry="4" fill="#6ee7b7" transform="rotate(18 74 38)" />
      </g>
    ),
  },
  {
    name: 'Luna Moth',
    bg: '#132836',
    render: () => (
      <g>
        <path d="M60 54C36 28 18 38 24 62C30 74 44 74 60 66Z" fill="#2dd4bf" />
        <path d="M60 54C84 28 102 38 96 62C90 74 76 74 60 66Z" fill="#2dd4bf" />
        <path d="M56 66C42 74 38 88 46 96C52 90 56 80 58 72Z" fill="#5eead4" />
        <path d="M64 66C78 74 82 88 74 96C68 90 64 80 62 72Z" fill="#5eead4" />
        <ellipse cx="60" cy="60" rx="5" ry="18" fill="#fef08a" />
        <circle cx="40" cy="52" r="5" fill="#fde047" />
        <circle cx="80" cy="52" r="5" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Quartz Cluster',
    bg: '#162538',
    render: () => (
      <g>
        <polygon points="60,18 74,40 70,92 50,92 46,40" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2.5" />
        <polygon points="36,42 48,54 46,92 30,92 28,58" fill="#818cf8" stroke="#c7d2fe" strokeWidth="2" />
        <polygon points="84,46 92,60 90,92 74,92 72,58" fill="#2dd4bf" stroke="#99f6e4" strokeWidth="2" />
      </g>
    ),
  },
  {
    name: 'Spirit Stag',
    bg: '#12292d',
    render: () => (
      <g>
        <path d="M46 46L32 22M38 32L24 30M40 38L44 26M74 46L88 22M82 32L96 30M80 38L76 26" stroke="#fde047" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M42 50H78L70 92H50L42 50Z" fill="#5eead4" />
        <circle cx="52" cy="64" r="3" fill="#0f172a" />
        <circle cx="68" cy="64" r="3" fill="#0f172a" />
        <circle cx="60" cy="84" r="4" fill="#0f172a" />
      </g>
    ),
  },
  {
    name: 'Firefly Jar',
    bg: '#14262e',
    render: () => (
      <g>
        <rect x="44" y="22" width="32" height="10" rx="3" fill="#94a3b8" />
        <rect x="36" y="32" width="48" height="62" rx="12" fill="#0f2f38" stroke="#99f6e4" strokeWidth="3" />
        <circle cx="52" cy="54" r="5" fill="#fde047" />
        <circle cx="70" cy="66" r="4.5" fill="#fde047" />
        <circle cx="56" cy="76" r="4" fill="#a7f3d0" />
        <circle cx="66" cy="48" r="3" fill="#fef08a" />
      </g>
    ),
  },
  {
    name: 'Glow Toadstool',
    bg: '#152533',
    render: () => (
      <g>
        <path d="M50 62H70L74 94H46L50 62Z" fill="#ccfbf1" />
        <path d="M24 62C24 34 40 24 60 24C80 24 96 34 96 62H24Z" fill="#8b5cf6" />
        <circle cx="44" cy="46" r="5.5" fill="#2dd4bf" />
        <circle cx="62" cy="36" r="5" fill="#fde047" />
        <circle cx="76" cy="50" r="4.5" fill="#2dd4bf" />
      </g>
    ),
  },
  {
    name: 'Tree Frog',
    bg: '#112c24',
    render: () => (
      <g>
        <ellipse cx="60" cy="68" rx="28" ry="22" fill="#22c55e" />
        <circle cx="44" cy="44" r="10" fill="#4ade80" />
        <circle cx="76" cy="44" r="10" fill="#4ade80" />
        <circle cx="44" cy="44" r="4.5" fill="#0f172a" />
        <circle cx="76" cy="44" r="4.5" fill="#0f172a" />
        <path d="M46 72Q60 82 74 72" fill="none" stroke="#14532d" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Moonflower',
    bg: '#172336',
    render: () => (
      <g>
        <circle cx="60" cy="34" r="14" fill="#c4b5fd" />
        <circle cx="84" cy="52" r="14" fill="#a78bfa" />
        <circle cx="74" cy="80" r="14" fill="#c4b5fd" />
        <circle cx="46" cy="80" r="14" fill="#a78bfa" />
        <circle cx="36" cy="52" r="14" fill="#c4b5fd" />
        <circle cx="60" cy="58" r="12" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Hummingbird',
    bg: '#122933',
    render: () => (
      <g>
        <path d="M48 64C48 48 64 42 74 52L96 46L76 62C74 76 60 82 44 84L48 64Z" fill="#14b8a6" />
        <path d="M56 54C36 30 22 36 36 58Z" fill="#38bdf8" />
        <circle cx="69" cy="54" r="2.8" fill="#0f172a" />
      </g>
    ),
  },
  {
    name: 'Ancient Oak',
    bg: '#112a22',
    render: () => (
      <g>
        <rect x="52" y="64" width="16" height="32" rx="3" fill="#78350f" />
        <circle cx="60" cy="44" r="24" fill="#10b981" />
        <circle cx="40" cy="54" r="16" fill="#059669" />
        <circle cx="80" cy="54" r="16" fill="#059669" />
        <circle cx="52" cy="40" r="4" fill="#fde047" />
        <circle cx="70" cy="50" r="3.5" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Dragonfly',
    bg: '#122836',
    render: () => (
      <g>
        <ellipse cx="38" cy="48" rx="18" ry="7" fill="#7dd3fc" opacity="0.85" transform="rotate(-12 38 48)" />
        <ellipse cx="82" cy="48" rx="18" ry="7" fill="#7dd3fc" opacity="0.85" transform="rotate(12 82 48)" />
        <ellipse cx="40" cy="64" rx="15" ry="6" fill="#5eead4" opacity="0.8" transform="rotate(12 40 64)" />
        <ellipse cx="80" cy="64" rx="15" ry="6" fill="#5eead4" opacity="0.8" transform="rotate(-12 80 64)" />
        <line x1="60" y1="34" x2="60" y2="96" stroke="#2dd4bf" strokeWidth="6" strokeLinecap="round" />
        <circle cx="60" cy="34" r="7" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Water Lily',
    bg: '#102832',
    render: () => (
      <g>
        <path d="M22 72C22 58 98 58 98 72C98 86 22 86 22 72Z" fill="#059669" />
        <polygon points="60,30 72,66 48,66" fill="#f472b6" />
        <polygon points="42,40 62,66 34,66" fill="#ec4899" />
        <polygon points="78,40 86,66 58,66" fill="#ec4899" />
        <circle cx="60" cy="62" r="6" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Waterfall',
    bg: '#102636',
    render: () => (
      <g>
        <path d="M36 22H84V80H36V22Z" fill="#0ea5e9" />
        <line x1="48" y1="26" x2="48" y2="76" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
        <line x1="60" y1="32" x2="60" y2="78" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />
        <line x1="72" y1="26" x2="72" y2="74" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="60" cy="86" rx="34" ry="10" fill="#7dd3fc" />
      </g>
    ),
  },
  {
    name: 'Rune Stone',
    bg: '#15252b',
    render: () => (
      <g>
        <path d="M36 94L42 30C44 22 76 22 78 30L84 94H36Z" fill="#475569" stroke="#94a3b8" strokeWidth="2.5" />
        <path d="M60 38V80M48 52L60 40L72 52M48 68L60 56L72 68" fill="none" stroke="#2dd4bf" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    name: 'Blue Butterfly',
    bg: '#142338',
    render: () => (
      <g>
        <circle cx="40" cy="48" r="18" fill="#38bdf8" />
        <circle cx="80" cy="48" r="18" fill="#38bdf8" />
        <circle cx="44" cy="74" r="13" fill="#818cf8" />
        <circle cx="76" cy="74" r="13" fill="#818cf8" />
        <rect x="57" y="38" width="6" height="48" rx="3" fill="#0f172a" />
      </g>
    ),
  },
  {
    name: 'Golden Acorn',
    bg: '#162924',
    render: () => (
      <g>
        <line x1="60" y1="20" x2="60" y2="34" stroke="#a3e635" strokeWidth="5" strokeLinecap="round" />
        <path d="M38 52H82V66C82 82 72 94 60 98C48 94 38 82 38 66V52Z" fill="#facc15" />
        <path d="M32 48C32 34 88 34 88 48V56H32V48Z" fill="#047857" stroke="#34d399" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    name: 'Crescent Pond',
    bg: '#122236',
    render: () => (
      <g>
        <path d="M72 24C48 24 32 42 32 62C32 82 48 96 72 96C56 90 50 76 50 60C50 44 56 30 72 24Z" fill="#99f6e4" />
        <polygon points="80,34 83,42 91,42 85,47 87,55 80,50 73,55 75,47 69,42 77,42" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Forest Compass',
    bg: '#12272c',
    render: () => (
      <g>
        <circle cx="60" cy="60" r="32" fill="#0f2930" stroke="#2dd4bf" strokeWidth="4" />
        <polygon points="60,30 68,60 60,54 52,60" fill="#fde047" />
        <polygon points="60,90 68,60 60,66 52,60" fill="#38bdf8" />
        <circle cx="60" cy="60" r="5" fill="#ffffff" />
      </g>
    ),
  },
];

/**
 * Custom SVG card back for the Enchanted Forest theme.
 */
export const ForestCardBack = () => (
  <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
    <defs>
      <linearGradient id="forest-back-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#11423e" />
        <stop offset="100%" stopColor="#0b1f26" />
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#forest-back-bg)" />
    <rect x="9" y="9" width="102" height="102" rx="8" fill="none" stroke="#2dd4bf" strokeWidth="2.5" opacity="0.6" />
    <circle cx="60" cy="60" r="24" fill="none" stroke="#fde047" strokeWidth="2" opacity="0.55" />
    <path d="M60 28C72 44 72 76 60 92C48 76 48 44 60 28Z" fill="none" stroke="#2dd4bf" strokeWidth="2.5" opacity="0.85" />
    <path d="M28 60C44 48 76 48 92 60C76 72 44 72 28 60Z" fill="none" stroke="#2dd4bf" strokeWidth="2.5" opacity="0.85" />
    <circle cx="60" cy="60" r="6" fill="#fde047" />
  </svg>
);
