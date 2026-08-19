'use client';

import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

export default function ParticlesBg() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const list: Particle[] = [];
    const count = 30;
    for (let i = 0; i < count; i++) {
      list.push({
        id: i,
        size: Math.random() * 5 + 2,
        left: Math.random() * 100,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 10,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#D4AF37' : '#c9a227',
      });
    }
    setParticles(list);
  }, []);

  return (
    <div className="particles" id="particles" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            bottom: '-10px',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
            background: p.color,
          }}
        />
      ))}
    </div>
  );
}
