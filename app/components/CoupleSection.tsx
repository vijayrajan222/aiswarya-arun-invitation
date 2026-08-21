'use client';

import React from 'react';
import { weddingConfig } from '../config';

export default function CoupleSection() {
  return (
    <section className="couple-section" id="couple">
      <div className="section-header">
        <p className="section-tag">The Happy Couple</p>
        <h2 className="section-title">Meet Arun &amp; Aiswarya</h2>
        <div className="divider-line">
          <span />
          <span className="diamond">◆</span>
          <span />
        </div>
      </div>

      <div className="couple-grid">
        {/* GROOM CARD FIRST */}
        <div className="person-card">
          <div className="person-photo-ring">
            <div className="person-photo">
              <img
                src={weddingConfig.groomPhotoUrl}
                alt={weddingConfig.groomFullName}
                loading="lazy"
              />
            </div>
          </div>
          <h3 className="person-name">{weddingConfig.groomFullName}</h3>
          <p className="person-role">{weddingConfig.groomRole}</p>
          <div className="person-divider" />
          <p className="person-parents">{weddingConfig.groomParents}</p>
        </div>

        {/* BRIDE CARD SECOND */}
        <div className="person-card">
          <div className="person-photo-ring">
            <div className="person-photo">
              <img
                src={weddingConfig.bridePhotoUrl}
                alt={weddingConfig.brideFullName}
                loading="lazy"
              />
            </div>
          </div>
          <h3 className="person-name">{weddingConfig.brideFullName}</h3>
          <p className="person-role">{weddingConfig.brideRole}</p>
          <div className="person-divider" />
          <p className="person-parents">{weddingConfig.brideParents}</p>
        </div>
      </div>
    </section>
  );
}
