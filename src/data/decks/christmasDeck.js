import React from 'react';

/**
 * 18 bespoke festive holiday illustrations for the Christmas theme.
 */
export const CHRISTMAS_CARDS = [
  {
    name: 'Christmas Tree',
    bg: '#133126',
    render: () => (
      <g>
        <rect x="53" y="84" width="14" height="14" rx="2" fill="#7c4a21" />
        <polygon points="60,26 88,86 32,86" fill="#16a34a" />
        <polygon points="60,22 82,66 38,66" fill="#22c55e" />
        <polygon points="60,16 64,24 72,24 66,29 68,36 60,32 52,36 54,29 48,24 56,24" fill="#fde047" />
        <circle cx="52" cy="52" r="4" fill="#ef4444" />
        <circle cx="68" cy="60" r="4" fill="#f59e0b" />
        <circle cx="48" cy="74" r="4" fill="#38bdf8" />
        <circle cx="67" cy="76" r="4" fill="#ef4444" />
      </g>
    ),
  },
  {
    name: 'Santa Hat',
    bg: '#1c2b38',
    render: () => (
      <g>
        <path d="M28 76C34 40 58 24 88 38C82 48 84 62 90 76H28Z" fill="#dc2626" />
        <rect x="22" y="72" width="76" height="16" rx="8" fill="#f8fafc" />
        <circle cx="90" cy="40" r="10" fill="#f8fafc" />
      </g>
    ),
  },
  {
    name: 'Holiday Gift',
    bg: '#1a2f2b',
    render: () => (
      <g>
        <rect x="28" y="44" width="64" height="50" rx="5" fill="#dc2626" />
        <rect x="24" y="36" width="72" height="14" rx="4" fill="#ef4444" />
        <rect x="54" y="36" width="12" height="58" fill="#facc15" />
        <rect x="28" y="62" width="64" height="10" fill="#facc15" />
        <path d="M60 36C48 20 34 26 42 36M60 36C72 20 86 26 78 36" fill="none" stroke="#facc15" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Candy Cane',
    bg: '#2b1822',
    render: () => (
      <g>
        <path d="M48 94V44C48 26 78 26 78 44V52" fill="none" stroke="#ffffff" strokeWidth="14" strokeLinecap="round" />
        <path d="M48 94V44C48 26 78 26 78 44V52" fill="none" stroke="#ef4444" strokeWidth="14" strokeLinecap="round" strokeDasharray="10 12" />
      </g>
    ),
  },
  {
    name: 'Snowman',
    bg: '#162c3e',
    render: () => (
      <g>
        <circle cx="60" cy="76" r="22" fill="#f8fafc" />
        <circle cx="60" cy="46" r="15" fill="#f8fafc" />
        <rect x="46" y="29" width="28" height="4" rx="2" fill="#1e293b" />
        <rect x="51" y="16" width="18" height="14" rx="2" fill="#1e293b" />
        <rect x="51" y="26" width="18" height="4" fill="#dc2626" />
        <circle cx="55" cy="43" r="2.2" fill="#0f172a" />
        <circle cx="65" cy="43" r="2.2" fill="#0f172a" />
        <polygon points="60,46 74,49 60,52" fill="#f97316" />
        <rect x="45" y="57" width="30" height="7" rx="3.5" fill="#dc2626" />
        <circle cx="60" cy="72" r="2.5" fill="#0f172a" />
        <circle cx="60" cy="82" r="2.5" fill="#0f172a" />
      </g>
    ),
  },
  {
    name: 'Snowflake',
    bg: '#112a3d',
    render: () => (
      <g stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round">
        <line x1="60" y1="18" x2="60" y2="102" />
        <line x1="18" y1="60" x2="102" y2="60" />
        <line x1="30" y1="30" x2="90" y2="90" />
        <line x1="90" y1="30" x2="30" y2="90" />
        <circle cx="60" cy="60" r="10" fill="#e0f2fe" stroke="none" />
        <circle cx="60" cy="24" r="4" fill="#e0f2fe" stroke="none" />
        <circle cx="60" cy="96" r="4" fill="#e0f2fe" stroke="none" />
        <circle cx="24" cy="60" r="4" fill="#e0f2fe" stroke="none" />
        <circle cx="96" cy="60" r="4" fill="#e0f2fe" stroke="none" />
      </g>
    ),
  },
  {
    name: 'Gingerbread',
    bg: '#2d1f18',
    render: () => (
      <g>
        <circle cx="60" cy="34" r="14" fill="#b4692c" />
        <rect x="45" y="46" width="30" height="32" rx="10" fill="#b4692c" />
        <line x1="28" y1="54" x2="92" y2="54" stroke="#b4692c" strokeWidth="12" strokeLinecap="round" />
        <line x1="51" y1="74" x2="45" y2="94" stroke="#b4692c" strokeWidth="12" strokeLinecap="round" />
        <line x1="69" y1="74" x2="75" y2="94" stroke="#b4692c" strokeWidth="12" strokeLinecap="round" />
        <circle cx="55" cy="32" r="2.3" fill="#fff" />
        <circle cx="65" cy="32" r="2.3" fill="#fff" />
        <path d="M54 39Q60 44 66 39" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="57" r="3.5" fill="#ef4444" />
        <circle cx="60" cy="68" r="3.5" fill="#22c55e" />
      </g>
    ),
  },
  {
    name: 'Bauble Ornament',
    bg: '#152e27',
    render: () => (
      <g>
        <path d="M54 24C54 16 66 16 66 24" fill="none" stroke="#facc15" strokeWidth="3.5" />
        <rect x="52" y="24" width="16" height="10" rx="3" fill="#facc15" />
        <circle cx="60" cy="65" r="30" fill="#dc2626" />
        <path d="M32 62Q60 76 88 62" fill="none" stroke="#facc15" strokeWidth="5" />
        <path d="M36 48Q60 58 84 48" fill="none" stroke="#fef08a" strokeWidth="3" strokeDasharray="5 5" />
        <ellipse cx="47" cy="52" rx="4" ry="8" fill="#fff" opacity="0.35" transform="rotate(-25 47 52)" />
      </g>
    ),
  },
  {
    name: 'Stocking',
    bg: '#192f29',
    render: () => (
      <g>
        <path d="M46 28H78V66C78 78 68 88 52 92C38 95 28 86 30 75C32 65 46 62 46 62V28Z" fill="#dc2626" />
        <rect x="40" y="22" width="44" height="15" rx="6" fill="#f8fafc" />
        <path d="M32 76C36 74 42 78 44 88" fill="none" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Jingle Bells',
    bg: '#2c2219',
    render: () => (
      <g>
        <path d="M30 74C30 50 40 38 52 38C64 38 70 50 70 74H30Z" fill="#f59e0b" stroke="#fde047" strokeWidth="2.5" transform="rotate(-14 50 56)" />
        <path d="M52 74C52 50 62 38 74 38C86 38 92 50 92 74H52Z" fill="#fbbf24" stroke="#fef08a" strokeWidth="2.5" transform="rotate(14 72 56)" />
        <circle cx="46" cy="80" r="6" fill="#b45309" />
        <circle cx="76" cy="80" r="6" fill="#b45309" />
        <path d="M46 34C54 24 68 24 76 34" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Holly Berries',
    bg: '#142d22',
    render: () => (
      <g>
        <path d="M60 62C38 56 24 44 26 28C42 30 54 40 60 56Z" fill="#16a34a" stroke="#4ade80" strokeWidth="2" />
        <path d="M60 62C82 56 96 44 94 28C78 30 66 40 60 56Z" fill="#15803d" stroke="#4ade80" strokeWidth="2" />
        <path d="M60 64C48 80 50 94 60 100C70 94 72 80 60 64Z" fill="#16a34a" stroke="#4ade80" strokeWidth="2" />
        <circle cx="53" cy="58" r="8" fill="#ef4444" />
        <circle cx="67" cy="58" r="8" fill="#dc2626" />
        <circle cx="60" cy="68" r="8" fill="#ef4444" />
      </g>
    ),
  },
  {
    name: 'Holiday Wreath',
    bg: '#1a2d26',
    render: () => (
      <g>
        <circle cx="60" cy="60" r="30" fill="none" stroke="#15803d" strokeWidth="16" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="#22c55e" strokeWidth="8" strokeDasharray="10 8" />
        <circle cx="38" cy="44" r="4" fill="#ef4444" />
        <circle cx="84" cy="48" r="4" fill="#facc15" />
        <circle cx="80" cy="78" r="4" fill="#ef4444" />
        <circle cx="38" cy="76" r="4" fill="#facc15" />
        <polygon points="60,26 46,18 46,34" fill="#dc2626" />
        <polygon points="60,26 74,18 74,34" fill="#dc2626" />
        <circle cx="60" cy="26" r="5" fill="#ef4444" />
      </g>
    ),
  },
  {
    name: 'Hot Cocoa',
    bg: '#2b1d20',
    render: () => (
      <g>
        <path d="M80 54H90C96 54 96 76 90 76H80" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
        <rect x="30" y="44" width="52" height="46" rx="8" fill="#dc2626" />
        <ellipse cx="56" cy="46" rx="22" ry="6" fill="#5c3317" />
        <circle cx="48" cy="45" r="5" fill="#fff" />
        <circle cx="58" cy="43" r="5" fill="#fff" />
        <circle cx="66" cy="46" r="4.5" fill="#fff" />
        <path d="M46 32C44 26 48 22 46 16M60 30C58 24 62 20 60 14" fill="none" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      </g>
    ),
  },
  {
    name: 'Reindeer',
    bg: '#1c2b28',
    render: () => (
      <g>
        <path d="M44 42L34 22M38 30L28 28M76 42L86 22M82 30L92 28" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="60" cy="64" rx="24" ry="26" fill="#a16207" />
        <ellipse cx="60" cy="72" rx="15" ry="12" fill="#d9a066" />
        <circle cx="50" cy="56" r="3.5" fill="#1e293b" />
        <circle cx="70" cy="56" r="3.5" fill="#1e293b" />
        <circle cx="60" cy="70" r="7" fill="#ef4444" />
      </g>
    ),
  },
  {
    name: 'North Star',
    bg: '#14243b',
    render: () => (
      <g>
        <polygon points="60,16 70,48 102,60 70,72 60,104 50,72 18,60 50,48" fill="#facc15" />
        <polygon points="60,28 66,52 90,60 66,68 60,92 54,68 30,60 54,52" fill="#fef08a" />
      </g>
    ),
  },
  {
    name: 'Festive Candle',
    bg: '#2b1b24',
    render: () => (
      <g>
        <rect x="44" y="48" width="32" height="44" rx="5" fill="#ef4444" />
        <path d="M44 54C50 60 56 50 62 56C68 62 72 52 76 54V48H44V54Z" fill="#fef2f2" />
        <path d="M60 18C68 30 70 40 60 46C50 40 52 30 60 18Z" fill="#f59e0b" />
        <path d="M60 28C64 34 64 40 60 44C56 40 56 34 60 28Z" fill="#fef08a" />
        <rect x="34" y="90" width="52" height="8" rx="4" fill="#facc15" />
      </g>
    ),
  },
  {
    name: 'Winter Mitten',
    bg: '#162c38',
    render: () => (
      <g>
        <path d="M42 78V44C42 26 78 26 78 44V78H42Z" fill="#dc2626" />
        <path d="M44 58L30 50C24 46 20 56 26 62L44 72Z" fill="#dc2626" />
        <rect x="38" y="76" width="44" height="14" rx="5" fill="#f8fafc" />
        <circle cx="60" cy="48" r="8" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="4 4" />
      </g>
    ),
  },
  {
    name: 'Santa Sleigh',
    bg: '#182b2e',
    render: () => (
      <g>
        <path d="M24 84H92C98 84 100 76 94 72" fill="none" stroke="#facc15" strokeWidth="5" strokeLinecap="round" />
        <line x1="40" y1="74" x2="40" y2="84" stroke="#facc15" strokeWidth="4" />
        <line x1="76" y1="74" x2="76" y2="84" stroke="#facc15" strokeWidth="4" />
        <path d="M28 46H46L56 60H86C86 72 78 76 66 76H34C28 76 26 62 28 46Z" fill="#dc2626" stroke="#facc15" strokeWidth="2.5" />
        <rect x="52" y="34" width="22" height="18" rx="3" fill="#22c55e" />
        <rect x="61" y="34" width="4" height="18" fill="#facc15" />
      </g>
    ),
  },
];

/**
 * Custom SVG card back for the Christmas theme.
 */
export const ChristmasCardBack = () => (
  <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
    <defs>
      <linearGradient id="xmas-back-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#991b1b" />
        <stop offset="100%" stopColor="#14532d" />
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#xmas-back-bg)" />
    <rect x="9" y="9" width="102" height="102" rx="8" fill="none" stroke="#f2c96b" strokeWidth="2.5" opacity="0.7" />
    <g stroke="#f2c96b" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
      <line x1="60" y1="26" x2="60" y2="94" />
      <line x1="26" y1="60" x2="94" y2="60" />
      <line x1="36" y1="36" x2="84" y2="84" />
      <line x1="84" y1="36" x2="36" y2="84" />
    </g>
    <circle cx="60" cy="60" r="8" fill="#fef08a" />
  </svg>
);
