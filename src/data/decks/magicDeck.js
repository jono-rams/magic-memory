import React from 'react';

/**
 * 18 bespoke fantasy RPG card illustrations for the Classic Magic theme.
 * Slots 0-5 correspond to the original 6 Magic Match items.
 */
export const MAGIC_CARDS = [
  {
    name: 'Knight Helmet',
    bg: '#2b1e3f',
    render: () => (
      <g>
        <path d="M36 52C36 30 84 30 84 52V84C84 89 79 92 73 92H47C41 92 36 89 36 84V52Z" fill="#6b3fa0" stroke="#f5b841" strokeWidth="3.5" />
        <path d="M54 24H66V54H82V64H66V92H54V64H38V54H54V24Z" fill="#f5b841" />
        <path d="M44 58H76V68C76 74 68 78 60 78C52 78 44 74 44 68V58Z" fill="#1a1128" />
        <ellipse cx="47" cy="42" rx="4" ry="7" fill="#fff" opacity="0.35" transform="rotate(-20 47 42)" />
      </g>
    ),
  },
  {
    name: 'Magic Potion',
    bg: '#231d42',
    render: () => (
      <g>
        <rect x="51" y="20" width="18" height="10" rx="3" fill="#c08457" />
        <path d="M48 30H72V42L87 68C91 76 85 94 74 94H46C35 94 29 76 33 68L48 42V30Z" fill="#312e81" stroke="#c4b5fd" strokeWidth="3" />
        <path d="M38 68C45 64 55 72 64 68C72 64 78 66 82 68C85 75 81 89 72 89H48C39 89 35 75 38 68Z" fill="#ec4899" />
        <circle cx="52" cy="78" r="4" fill="#fbcfe8" opacity="0.8" />
        <circle cx="67" cy="74" r="3" fill="#fbcfe8" opacity="0.7" />
        <circle cx="61" cy="83" r="2.5" fill="#fff" opacity="0.8" />
      </g>
    ),
  },
  {
    name: 'Ruby Ring',
    bg: '#321c38',
    render: () => (
      <g>
        <circle cx="60" cy="68" r="26" fill="none" stroke="#f5b841" strokeWidth="9" />
        <circle cx="60" cy="68" r="26" fill="none" stroke="#fde68a" strokeWidth="2.5" strokeDasharray="18 30" />
        <polygon points="60,22 76,36 68,48 52,48 44,36" fill="#e11d48" stroke="#fda4af" strokeWidth="2.5" />
        <polygon points="60,22 68,36 60,48 52,36" fill="#fb7185" opacity="0.75" />
      </g>
    ),
  },
  {
    name: 'Ancient Scroll',
    bg: '#2d2236',
    render: () => (
      <g>
        <rect x="32" y="28" width="56" height="64" rx="4" fill="#f3d5a5" stroke="#b47b44" strokeWidth="3" />
        <rect x="26" y="22" width="68" height="12" rx="6" fill="#d9a066" stroke="#8c5828" strokeWidth="2.5" />
        <rect x="26" y="86" width="68" height="12" rx="6" fill="#d9a066" stroke="#8c5828" strokeWidth="2.5" />
        <line x1="42" y1="47" x2="78" y2="47" stroke="#7c4a21" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="42" y1="59" x2="74" y2="59" stroke="#7c4a21" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="42" y1="71" x2="66" y2="71" stroke="#7c4a21" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="76" cy="74" r="7" fill="#c23866" />
      </g>
    ),
  },
  {
    name: 'Royal Shield',
    bg: '#1e2742',
    render: () => (
      <g>
        <path d="M60 20L90 32V58C90 77 77 90 60 98C43 90 30 77 30 58V32L60 20Z" fill="#2563eb" stroke="#f5b841" strokeWidth="4.5" />
        <path d="M60 26L83 36V57C83 72 73 83 60 90V26Z" fill="#1d4ed8" />
        <polygon points="60,40 65,52 78,52 67,60 71,72 60,65 49,72 53,60 42,52 55,52" fill="#f5b841" />
      </g>
    ),
  },
  {
    name: 'Crystal Sword',
    bg: '#21223e',
    render: () => (
      <g transform="rotate(45 60 60)">
        <polygon points="60,14 68,28 66,74 54,74 52,28" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2" />
        <line x1="60" y1="20" x2="60" y2="72" stroke="#64748b" strokeWidth="2.5" />
        <rect x="42" y="72" width="36" height="8" rx="4" fill="#f5b841" />
        <rect x="56" y="80" width="8" height="18" rx="3" fill="#7c2d12" />
        <circle cx="60" cy="100" r="6" fill="#38bdf8" stroke="#f5b841" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    name: 'Wizard Hat',
    bg: '#231a3d',
    render: () => (
      <g>
        <ellipse cx="60" cy="86" rx="38" ry="11" fill="#4c1d95" stroke="#a78bfa" strokeWidth="2.5" />
        <path d="M34 83L54 22C57 18 65 20 68 32L86 83H34Z" fill="#5b21b6" stroke="#a78bfa" strokeWidth="2.5" />
        <path d="M39 74C52 79 68 79 81 74L84 82C68 87 52 87 36 82L39 74Z" fill="#f5b841" />
        <polygon points="59,42 62,49 69,49 63,53 65,60 59,56 53,60 55,53 49,49 56,49" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Crystal Ball',
    bg: '#1c2340',
    render: () => (
      <g>
        <circle cx="60" cy="54" r="30" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="3" />
        <circle cx="60" cy="54" r="22" fill="#a855f7" opacity="0.55" />
        <path d="M44 43C48 36 56 32 64 33" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        <circle cx="72" cy="60" r="4" fill="#e0f2fe" opacity="0.8" />
        <path d="M38 82H82L88 96H32L38 82Z" fill="#f5b841" stroke="#b45309" strokeWidth="2.5" />
      </g>
    ),
  },
  {
    name: 'Spellbook',
    bg: '#331d32',
    render: () => (
      <g>
        <rect x="30" y="22" width="60" height="76" rx="6" fill="#9f1239" stroke="#f5b841" strokeWidth="3" />
        <rect x="30" y="22" width="12" height="76" rx="3" fill="#701a37" />
        <rect x="46" y="34" width="34" height="52" rx="3" fill="none" stroke="#f5b841" strokeWidth="2" />
        <polygon points="63,46 66,55 75,55 68,60 70,69 63,64 56,69 58,60 51,55 60,55" fill="#fde047" />
      </g>
    ),
  },
  {
    name: 'Star Wand',
    bg: '#281e42',
    render: () => (
      <g>
        <line x1="28" y1="92" x2="72" y2="48" stroke="#c08457" strokeWidth="8" strokeLinecap="round" />
        <line x1="28" y1="92" x2="72" y2="48" stroke="#f5b841" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8" />
        <polygon points="78,20 83,34 98,34 86,43 90,57 78,48 66,57 70,43 58,34 73,34" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx="42" cy="42" r="3" fill="#38bdf8" />
        <circle cx="88" cy="70" r="3.5" fill="#f472b6" />
      </g>
    ),
  },
  {
    name: 'Golden Crown',
    bg: '#332436',
    render: () => (
      <g>
        <path d="M24 80L30 40L48 58L60 32L72 58L90 40L96 80H24Z" fill="#f5b841" stroke="#fef08a" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="24" y="78" width="72" height="12" rx="4" fill="#d97706" />
        <circle cx="60" cy="68" r="5" fill="#e11d48" />
        <circle cx="40" cy="70" r="4" fill="#38bdf8" />
        <circle cx="80" cy="70" r="4" fill="#38bdf8" />
      </g>
    ),
  },
  {
    name: 'Treasure Chest',
    bg: '#2e2030',
    render: () => (
      <g>
        <path d="M26 50C26 34 94 34 94 50V56H26V50Z" fill="#92400e" stroke="#f5b841" strokeWidth="3" />
        <rect x="26" y="56" width="68" height="36" rx="4" fill="#78350f" stroke="#f5b841" strokeWidth="3" />
        <line x1="26" y1="56" x2="94" y2="56" stroke="#f5b841" strokeWidth="4" />
        <rect x="52" y="48" width="16" height="18" rx="3" fill="#f5b841" />
        <circle cx="60" cy="57" r="3" fill="#1f1626" />
      </g>
    ),
  },
  {
    name: 'Dragon Egg',
    bg: '#1c2b38',
    render: () => (
      <g>
        <path d="M60 20C40 20 32 48 32 68C32 86 44 98 60 98C76 98 88 86 88 68C88 48 80 20 60 20Z" fill="#0d9488" stroke="#5eead4" strokeWidth="3" />
        <path d="M40 58L52 48L62 60L74 48L82 58" fill="none" stroke="#99f6e4" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M38 74L50 66L60 76L72 66L82 74" fill="none" stroke="#f5b841" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    name: 'Hourglass',
    bg: '#2a223b',
    render: () => (
      <g>
        <rect x="34" y="20" width="52" height="8" rx="4" fill="#f5b841" />
        <rect x="34" y="92" width="52" height="8" rx="4" fill="#f5b841" />
        <path d="M40 28H80L64 58L80 92H40L56 58L40 28Z" fill="#312e81" stroke="#cbd5e1" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="48,38 72,38 60,55" fill="#fbbf24" />
        <polygon points="45,88 75,88 60,70" fill="#fbbf24" />
      </g>
    ),
  },
  {
    name: 'Arcane Lantern',
    bg: '#23203b',
    render: () => (
      <g>
        <path d="M48 28C48 20 72 20 72 28" fill="none" stroke="#f5b841" strokeWidth="4" />
        <rect x="40" y="28" width="40" height="8" rx="3" fill="#f5b841" />
        <path d="M42 36H78L84 82H36L42 36Z" fill="#1e1b4b" stroke="#f5b841" strokeWidth="3" />
        <path d="M60 46C67 55 70 64 60 74C50 64 53 55 60 46Z" fill="#38bdf8" />
        <path d="M60 54C64 60 65 65 60 71C55 65 56 60 60 54Z" fill="#e0f2fe" />
        <rect x="34" y="82" width="52" height="10" rx="4" fill="#f5b841" />
      </g>
    ),
  },
  {
    name: 'Golden Key',
    bg: '#2d1f36',
    render: () => (
      <g transform="rotate(-35 60 60)">
        <circle cx="38" cy="60" r="16" fill="none" stroke="#f5b841" strokeWidth="7" />
        <circle cx="38" cy="60" r="6" fill="#c23866" />
        <line x1="54" y1="60" x2="96" y2="60" stroke="#f5b841" strokeWidth="7" strokeLinecap="round" />
        <line x1="78" y1="60" x2="78" y2="74" stroke="#f5b841" strokeWidth="6" strokeLinecap="round" />
        <line x1="90" y1="60" x2="90" y2="72" stroke="#f5b841" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Phoenix Quill',
    bg: '#341e33',
    render: () => (
      <g>
        <path d="M30 92C44 68 58 44 88 22C86 48 70 72 44 82L30 92Z" fill="#f43f5e" stroke="#fda4af" strokeWidth="2.5" />
        <path d="M46 74C58 58 70 42 86 24" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M26 96L42 82" stroke="#f5b841" strokeWidth="4.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    name: 'Chalice',
    bg: '#261e3d',
    render: () => (
      <g>
        <path d="M34 24H86V44C86 60 74 70 60 70C46 70 34 60 34 44V24Z" fill="#f5b841" stroke="#fef08a" strokeWidth="2.5" />
        <rect x="55" y="70" width="10" height="18" fill="#d97706" />
        <rect x="40" y="86" width="40" height="10" rx="5" fill="#f5b841" />
        <circle cx="60" cy="46" r="7" fill="#9333ea" stroke="#e9d5ff" strokeWidth="2" />
      </g>
    ),
  },
];

/**
 * Custom SVG card back for the Classic Magic theme.
 */
export const MagicCardBack = () => (
  <svg viewBox="0 0 120 120" className="card-svg" aria-hidden="true">
    <defs>
      <linearGradient id="magic-back-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3b1d5e" />
        <stop offset="100%" stopColor="#1e1233" />
      </linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#magic-back-bg)" />
    <rect x="9" y="9" width="102" height="102" rx="8" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.55" />
    <polygon points="60,20 96,60 60,100 24,60" fill="none" stroke="#f5b841" strokeWidth="2" opacity="0.5" />
    <circle cx="60" cy="60" r="22" fill="none" stroke="#d9467a" strokeWidth="2.5" opacity="0.7" />
    <polygon points="60,42 65,55 78,60 65,65 60,78 55,65 42,60 55,55" fill="#f5b841" opacity="0.9" />
  </svg>
);
