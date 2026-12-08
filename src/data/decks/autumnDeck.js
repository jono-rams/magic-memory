import React from 'react';

/**
 * 18 bespoke cozy autumn illustrations for the Cozy Autumn theme.
 */
export const AUTUMN_CARDS = [
  {
    name: 'Maple Leaf',
    bg: '#331d14',
    render: () => (
      <g>
        <path d="M60 18L68 40L88 34L78 52L96 60L74 70L80 84L60 76L40 84L46 70L24 60L42 52L32 34L52 40Z" fill="#ea580c" stroke="#fdba74" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="60" y1="42" x2="60" y2="100" stroke="#9a3412" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Pumpkin',
    bg: '#2f1e14',
    render: () => (
      <g>
        <path d="M58 34C58 24 66 20 72 24" fill="none" stroke="#65a30d" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="42" cy="64" rx="18" ry="26" fill="#ea580c" />
        <ellipse cx="78" cy="64" rx="18" ry="26" fill="#ea580c" />
        <ellipse cx="60" cy="64" rx="20" ry="28" fill="#f97316" stroke="#c2410c" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    name: 'Acorn',
    bg: '#2c1e16',
    render: () => (
      <g>
        <line x1="60" y1="18" x2="60" y2="32" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
        <path d="M36 52H84V64C84 82 72 94 60 98C48 94 36 82 36 64V52Z" fill="#d97706" />
        <path d="M30 48C30 32 90 32 90 48V56H30V48Z" fill="#78350f" stroke="#b45309" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    name: 'Spiced Cider',
    bg: '#341e18',
    render: () => (
      <g>
        <path d="M80 54H90C96 54 96 76 90 76H80" fill="none" stroke="#d97706" strokeWidth="7" strokeLinecap="round" />
        <rect x="30" y="44" width="52" height="46" rx="8" fill="#d97706" />
        <ellipse cx="56" cy="46" rx="22" ry="6" fill="#7c2d12" />
        <line x1="64" y1="28" x2="72" y2="48" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
        <path d="M46 34C44 28 48 24 46 18M56 32C54 26 58 22 56 16" fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
    ),
  },
  {
    name: 'Forest Mushroom',
    bg: '#2c1c19',
    render: () => (
      <g>
        <path d="M48 60H72L76 92H44L48 60Z" fill="#fef3c7" />
        <path d="M24 62C24 34 40 24 60 24C80 24 96 34 96 62H24Z" fill="#dc2626" />
        <circle cx="44" cy="44" r="6" fill="#fef3c7" />
        <circle cx="64" cy="36" r="5" fill="#fef3c7" />
        <circle cx="78" cy="50" r="5" fill="#fef3c7" />
      </g>
    ),
  },
  {
    name: 'Red Fox',
    bg: '#2b1e1a',
    render: () => (
      <g>
        <polygon points="30,30 48,44 34,58" fill="#ea580c" />
        <polygon points="90,30 72,44 86,58" fill="#ea580c" />
        <polygon points="60,92 28,50 92,50" fill="#f97316" />
        <polygon points="60,92 42,68 78,68" fill="#fef3c7" />
        <circle cx="48" cy="58" r="3.5" fill="#1c1917" />
        <circle cx="72" cy="58" r="3.5" fill="#1c1917" />
        <circle cx="60" cy="86" r="5" fill="#1c1917" />
      </g>
    ),
  },
  {
    name: 'Barn Owl',
    bg: '#281d22',
    render: () => (
      <g>
        <ellipse cx="60" cy="64" rx="28" ry="32" fill="#92400e" />
        <ellipse cx="60" cy="74" rx="18" ry="18" fill="#fde68a" opacity="0.85" />
        <circle cx="48" cy="48" r="10" fill="#fef3c7" />
        <circle cx="72" cy="48" r="10" fill="#fef3c7" />
        <circle cx="48" cy="48" r="4.5" fill="#1c1917" />
        <circle cx="72" cy="48" r="4.5" fill="#1c1917" />
        <polygon points="60,54 55,62 65,62" fill="#f59e0b" />
      </g>
    ),
  },
  {
    name: 'Apple Pie',
    bg: '#322018',
    render: () => (
      <g>
        <ellipse cx="60" cy="68" rx="36" ry="20" fill="#d97706" stroke="#fde68a" strokeWidth="3" />
        <ellipse cx="60" cy="64" rx="30" ry="14" fill="#b45309" />
        <line x1="38" y1="56" x2="82" y2="72" stroke="#f59e0b" strokeWidth="4" />
        <line x1="38" y1="72" x2="82" y2="56" stroke="#f59e0b" strokeWidth="4" />
        <line x1="50" y1="52" x2="70" y2="76" stroke="#f59e0b" strokeWidth="4" />
      </g>
    ),
  },
  {
    name: 'Pine Cone',
    bg: '#291e17',
    render: () => (
      <g>
        <ellipse cx="60" cy="62" rx="24" ry="34" fill="#78350f" />
        <path d="M40 44L60 56L80 44M36 58L60 72L84 58M40 74L60 86L80 74" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    name: 'Porch Lantern',
    bg: '#2b1f18',
    render: () => (
      <g>
        <path d="M48 28C48 20 72 20 72 28" fill="none" stroke="#d97706" strokeWidth="4" />
        <rect x="40" y="28" width="40" height="8" rx="3" fill="#b45309" />
        <rect x="42" y="36" width="36" height="46" rx="4" fill="#451a03" stroke="#d97706" strokeWidth="3" />
        <path d="M60 46C67 56 68 66 60 74C52 66 53 56 60 46Z" fill="#fbbf24" />
        <rect x="34" y="82" width="52" height="10" rx="4" fill="#b45309" />
      </g>
    ),
  },
  {
    name: 'Knit Scarf',
    bg: '#2f1a1c',
    render: () => (
      <g>
        <rect x="28" y="36" width="64" height="20" rx="10" fill="#dc2626" />
        <rect x="40" y="36" width="10" height="20" fill="#facc15" />
        <rect x="64" y="36" width="10" height="20" fill="#facc15" />
        <rect x="64" y="50" width="20" height="42" rx="6" fill="#b91c1c" />
        <rect x="64" y="66" width="20" height="8" fill="#facc15" />
      </g>
    ),
  },
  {
    name: 'Rain Umbrella',
    bg: '#261e24',
    render: () => (
      <g>
        <path d="M24 58C24 34 96 34 96 58Z" fill="#ea580c" stroke="#fdba74" strokeWidth="2.5" />
        <path d="M60 58V88C60 94 50 94 50 88" fill="none" stroke="#fde68a" strokeWidth="5" strokeLinecap="round" />
        <line x1="60" y1="26" x2="60" y2="36" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Sunflower',
    bg: '#2f2214',
    render: () => (
      <g>
        <circle cx="60" cy="60" r="32" fill="none" stroke="#facc15" strokeWidth="14" strokeDasharray="10 6" />
        <circle cx="60" cy="60" r="18" fill="#78350f" stroke="#f59e0b" strokeWidth="3" />
      </g>
    ),
  },
  {
    name: 'Golden Pear',
    bg: '#292216',
    render: () => (
      <g>
        <path d="M60 22C60 22 64 30 60 36" fill="none" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="70" cy="28" rx="9" ry="5" fill="#65a30d" transform="rotate(-25 70 28)" />
        <path d="M60 34C48 34 46 50 38 64C32 76 42 94 60 94C78 94 88 76 82 64C74 50 72 34 60 34Z" fill="#eab308" />
      </g>
    ),
  },
  {
    name: 'Cinnamon Roll',
    bg: '#322019',
    render: () => (
      <g>
        <circle cx="60" cy="60" r="32" fill="#d97706" />
        <path d="M60 60C60 52 70 52 70 60C70 72 48 72 48 60C48 42 78 42 78 60C78 82 40 82 40 60" fill="none" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Harvest Moon',
    bg: '#261b26',
    render: () => (
      <g>
        <path d="M72 24C48 24 32 42 32 62C32 82 48 96 72 96C56 90 50 76 50 60C50 44 56 30 72 24Z" fill="#fbbf24" />
        <circle cx="78" cy="40" r="4" fill="#fde68a" />
        <circle cx="86" cy="58" r="3" fill="#fde68a" />
      </g>
    ),
  },
  {
    name: 'Cozy Cabin',
    bg: '#2c1d18',
    render: () => (
      <g>
        <rect x="74" y="28" width="10" height="22" fill="#9a3412" />
        <polygon points="60,26 94,56 26,56" fill="#b45309" stroke="#fde68a" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="34" y="56" width="52" height="36" fill="#78350f" />
        <rect x="52" y="68" width="16" height="24" rx="2" fill="#451a03" />
        <rect x="39" y="64" width="9" height="9" fill="#facc15" />
        <rect x="72" y="64" width="9" height="9" fill="#facc15" />
      </g>
    ),
  },
  {
    name: 'Harvest Wheat',
    bg: '#2e2116',
    render: () => (
      <g>
        <line x1="60" y1="24" x2="60" y2="96" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="48" cy="38" rx="10" ry="5" fill="#fbbf24" transform="rotate(35 48 38)" />
        <ellipse cx="72" cy="38" rx="10" ry="5" fill="#fbbf24" transform="rotate(-35 72 38)" />
        <ellipse cx="48" cy="54" rx="10" ry="5" fill="#f59e0b" transform="rotate(35 48 54)" />
        <ellipse cx="72" cy="54" rx="10" ry="5" fill="#f59e0b" transform="rotate(-35 72 54)" />
        <ellipse cx="48" cy="70" rx="10" ry="5" fill="#fbbf24" transform="rotate(35 48 70)" />
        <ellipse cx="72" cy="70" rx="10" ry="5" fill="#fbbf24" transform="rotate(-35 72 70)" />
      </g>
    ),
  },
];

/**
 * Custom SVG card back for the Cozy Autumn theme.
 */
export const AutumnCardBack = () => (
  <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
    <defs>
      <linearGradient id="autumn-back-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7c2d12" />
        <stop offset="100%" stopColor="#3b180c" />
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#autumn-back-bg)" />
    <rect x="9" y="9" width="102" height="102" rx="8" fill="none" stroke="#f2b950" strokeWidth="2.5" opacity="0.65" />
    <circle cx="60" cy="60" r="28" fill="none" stroke="#e06d2b" strokeWidth="2.5" opacity="0.7" />
    <path d="M60 36L66 52L82 48L72 60L84 68L66 72L60 84L54 72L36 68L48 60L38 48L54 52Z" fill="#f2b950" opacity="0.9" />
  </svg>
);
