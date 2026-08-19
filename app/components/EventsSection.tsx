'use client';

import React from 'react';
import { Calendar, Clock, MapPin, Navigation, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config';

export default function EventsSection() {
  return (
    <section className="event-section" id="event">
      <div className="section-header light">
        <p className="section-tag">The Celebration</p>
        <h2 className="section-title">Join Us On Our Special Day</h2>
        <div className="divider-line">
          <span />
          <span className="diamond">◆</span>
          <span />
        </div>
      </div>

      <div className="event-cards">
        <div className="event-card">
          <div className="event-badge">Engagement Ceremony</div>
          <h3 className="event-name">Engagement Ceremony</h3>
          
          <div className="event-divider">
            <span />
            <span className="diamond small">◆</span>
            <span />
          </div>

          <div className="event-detail">
            <div className="event-icon">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="detail-label">DATE</p>
              <p className="detail-val">{weddingConfig.displayDateText}</p>
            </div>
          </div>

          <div className="event-detail">
            <div className="event-icon">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="detail-label">MUHURTHAM</p>
              <p className="detail-val">{weddingConfig.muhurthamTime}</p>
            </div>
          </div>

          <div className="event-detail">
            <div className="event-icon">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="detail-label">VENUE</p>
              <p className="detail-val">{weddingConfig.venueName}</p>
              <p className="detail-sub">{weddingConfig.venueSub}</p>
            </div>
          </div>

          <div className="pt-6">
            <a
              href={weddingConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fancy-maps-btn"
            >
              <Sparkles className="w-4 h-4 text-gold animate-spin" />
              <Navigation className="w-4 h-4" />
              <span>Get Directions on Google Maps</span>
              <Sparkles className="w-4 h-4 text-gold animate-spin" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
