'use client';

import React from 'react';
import { weddingConfig } from '../config';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="footer-names">
          {weddingConfig.groomName} &amp; {weddingConfig.brideName}
        </h2>
        
        <div className="divider-line small my-4">
          <span />
          <span className="diamond">◆</span>
          <span />
        </div>

        <p className="footer-date">
          {weddingConfig.displayDay} · {weddingConfig.displayMonth} · {weddingConfig.displayYear}
        </p>

        <p className="footer-sharing">
          We look forward to celebrating our special day with you!
        </p>

        <p className="text-xs text-white/50 font-serif italic mt-6">
          © {new Date().getFullYear()} {weddingConfig.groomName} &amp; {weddingConfig.brideName} Engagement
        </p>
      </div>
    </footer>
  );
}
