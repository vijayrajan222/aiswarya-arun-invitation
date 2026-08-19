'use client';

import React from 'react';
import { weddingConfig } from '../config';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-content">
        <h2 className="footer-names">
          {weddingConfig.brideName} &amp; {weddingConfig.groomName}
        </h2>
        <p className="footer-date">
          {weddingConfig.displayDay} · {weddingConfig.displayMonth} · {weddingConfig.displayYear}
        </p>
        <p className="footer-sharing">
          WITH BEST COMPLIMENTS &amp; BLESSINGS
        </p>
      </div>
    </footer>
  );
}
