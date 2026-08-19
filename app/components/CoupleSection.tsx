'use client';

import React from 'react';
import { weddingConfig } from '../config';

export default function CoupleSection() {
  return (
    <section className="couple-section" id="couple">
      <div className="section-header">
        <p className="section-tag">The Couple</p>
        <h2 className="section-title">Bride &amp; Groom</h2>
        <div className="divider-line">
          <span />
          <span className="diamond">◆</span>
          <span />
        </div>
      </div>

      <div className="couple-grid">
        {/* BRIDE CARD */}
        <div className="person-card bride-card">
          <div className="person-photo-ring">
            <div className="person-photo bride-photo">
              <img
                src={weddingConfig.bridePhotoUrl}
                alt={weddingConfig.brideFullName}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
          <div className="person-info">
            <h3 className="person-name">{weddingConfig.brideFullName}</h3>
            <p className="person-role">{weddingConfig.brideRole}</p>
            <div className="person-divider" />
            <p className="person-parents">{weddingConfig.brideParents}</p>
          </div>
        </div>

        {/* GROOM CARD */}
        <div className="person-card groom-card">
          <div className="person-photo-ring">
            <div className="person-photo groom-photo">
              <img
                src={weddingConfig.groomPhotoUrl}
                alt={weddingConfig.groomFullName}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
          <div className="person-info">
            <h3 className="person-name">{weddingConfig.groomFullName}</h3>
            <p className="person-role">{weddingConfig.groomRole}</p>
            <div className="person-divider" />
            <p className="person-parents">{weddingConfig.groomParents}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
