'use client';

import React, { useEffect, useState } from 'react';
import { weddingConfig } from '../config';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="preloader" className={hidden ? 'is-hidden' : ''} aria-hidden={hidden}>
      <div className="preloader-mark">
        <svg viewBox="0 0 100 100" className="preloader-ring">
          <circle cx="50" cy="50" r="42" />
        </svg>
        <span className="preloader-initials">
          {weddingConfig.coupleInitials}
        </span>
      </div>
    </div>
  );
}
