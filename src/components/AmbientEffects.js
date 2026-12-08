import React, { useMemo } from 'react';
import './AmbientEffects.css';

const PARTICLE_COUNT = 18;

/**
 * Subtle CSS-animated ambient particles tailored to the active theme.
 * Respects prefers-reduced-motion via CSS.
 * @param {{ themeId: string }} props - Component props.
 * @returns {JSX.Element} Decorative background particle layer.
 */
export default function AmbientEffects({ themeId }) {
  const particles = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
      const left = ((index * 37 + 11) % 94) + 3;
      const delay = ((index * 1.7) % 10).toFixed(2);
      const duration = (8 + (index % 7) * 1.6).toFixed(2);
      const size = 6 + (index % 4) * 3;
      const top = ((index * 29 + 7) % 88) + 6;
      return { id: index, left, top, delay, duration, size };
    });
  }, []);

  return (
    <div className={`ambient-layer ambient-${themeId}`} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="ambient-particle"
          style={{
            left: `${p.left}%`,
            top: themeId === 'forest' || themeId === 'magic' ? `${p.top}%` : '-20px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
