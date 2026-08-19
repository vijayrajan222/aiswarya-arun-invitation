'use client';

import React, { useState, useEffect } from 'react';
import { weddingConfig } from '../config';

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const targetDate = new Date(weddingConfig.weddingDateISO).getTime();

  useEffect(() => {
    const tick = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section className="countdown-section" id="countdown">
      <div className="section-header">
        <p className="section-tag">Mark Your Calendar</p>
        <h2 className="section-title">The Big Day Approaches</h2>
        <div className="divider-line">
          <span />
          <span className="diamond">◆</span>
          <span />
        </div>
      </div>

      <div className="countdown-grid">
        <div className="count-box">
          <span className="count-num" id="days">{String(timeLeft.days).padStart(2, '0')}</span>
          <span className="count-label">Days</span>
        </div>
        <div className="count-box">
          <span className="count-num" id="hours">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="count-label">Hours</span>
        </div>
        <div className="count-box">
          <span className="count-num" id="minutes">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="count-label">Minutes</span>
        </div>
        <div className="count-box">
          <span className="count-num" id="seconds">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="count-label">Seconds</span>
        </div>
      </div>

      <p className="countdown-note">
        {weddingConfig.displayDateText} · {weddingConfig.muhurthamTime}
      </p>
    </section>
  );
}
