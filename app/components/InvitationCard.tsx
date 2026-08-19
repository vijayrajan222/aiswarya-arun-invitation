'use client';

import React from 'react';
import { weddingConfig } from '../config';

export default function InvitationCard() {
  return (
    <section className="invitation-section" id="invitation">
      <div className="inv-card">
        <div className="inv-card-inner">
          <p className="inv-from-label">With the blessings of Almighty</p>
          <p className="inv-cordially">
            Cordially invite your esteemed presence with family<br />
            on the auspicious occasion of the Engagement Ceremony of their Daughter
          </p>

          <div className="divider-line small">
            <span />
            <span className="diamond">◆</span>
            <span />
          </div>

          <h2 className="inv-bride">{weddingConfig.brideFullName}</h2>
          <p className="inv-daughter">{weddingConfig.brideParents}</p>

          <p className="inv-with">with</p>

          <h2 className="inv-groom">{weddingConfig.groomFullName}</h2>
          <p className="inv-son">{weddingConfig.groomParents}</p>

          <div className="divider-line small">
            <span />
            <span className="diamond">◆</span>
            <span />
          </div>

          <p className="sharing-text">
            Engagement Ceremony will be solemnised on {weddingConfig.displayDateText} at {weddingConfig.venueName}, {weddingConfig.venueSub} between {weddingConfig.muhurthamTime}.
          </p>
        </div>

        {/* Four Gold Corner Decorations */}
        <div className="inv-corner inv-corner-tl" />
        <div className="inv-corner inv-corner-tr" />
        <div className="inv-corner inv-corner-bl" />
        <div className="inv-corner inv-corner-br" />
      </div>
    </section>
  );
}
