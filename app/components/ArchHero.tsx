'use client';

import React from 'react';
import confetti from 'canvas-confetti';
import { weddingConfig } from '../config';

interface ArchHeroProps {
  isOpen: boolean;
  onOpen: () => void;
}

export default function ArchHero({ isOpen, onOpen }: ArchHeroProps) {
  const handleOpenArch = () => {
    // Trigger confetti burst
    confetti({
      particleCount: 130,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#D4AF37', '#c9a227', '#f3f8f9', '#11526d'],
    });

    // Start background music (Mangalyam)
    window.dispatchEvent(new Event('play-music'));

    onOpen();
  };

  return (
    <section className={`hero ${isOpen ? 'is-open' : ''}`} id="hero">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src={weddingConfig.heroBgPhotoUrl}
          alt="Aiswarya & Arun"
          className="w-full h-full object-cover opacity-90 transition-all duration-1000"
        />
        {/* Subtle Vignette Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      </div>

      <div className="hero-overlay" />

      {/* Signature Arch Door Frame */}
      <div className={`arch-frame ${isOpen ? 'is-open' : ''}`} id="archFrame">
        {/* Left Arch Leaf */}
        <svg className="arch-leaf arch-leaf--left" viewBox="0 0 220 420" xmlns="http://www.w3.org/2000/svg">
          <path d="M220,420 L220,120 C220,55 175,10 110,0 L110,420 Z" />
          <path className="arch-leaf__inline" d="M110,20 C165,32 200,68 200,122 L200,400" />
        </svg>

        {/* Right Arch Leaf */}
        <svg className="arch-leaf arch-leaf--right" viewBox="0 0 220 420" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,420 L0,120 C0,55 45,10 110,0 L110,420 Z" />
          <path className="arch-leaf__inline" d="M110,20 C55,32 20,68 20,122 L20,400" />
        </svg>

        {/* Top Jasmine Garland */}
        <svg className="garland" viewBox="0 0 440 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path className="garland__string" d="M10,10 Q220,70 430,10" />
          <g className="garland__buds">
            <circle cx="40" cy="24" r="5" />
            <circle cx="80" cy="35" r="6" />
            <circle cx="120" cy="43" r="5" />
            <circle cx="160" cy="48" r="6" />
            <circle cx="200" cy="51" r="5" />
            <circle cx="240" cy="51" r="5" />
            <circle cx="280" cy="48" r="6" />
            <circle cx="320" cy="43" r="5" />
            <circle cx="360" cy="35" r="6" />
            <circle cx="400" cy="24" r="5" />
          </g>
        </svg>

        {/* Open Door Trigger Button */}
        {!isOpen && (
          <button type="button" className="arch-cta" onClick={handleOpenArch}>
            <span className="arch-cta__ring" />
            <span className="arch-cta__label">Open the Invitation</span>
          </button>
        )}
      </div>

      {/* Hero Content (Centered) */}
      <div className="hero-content">
        
        {/* Centered Golden Ganesha SVG */}
        <div className="ganesha-container">
          <svg
            className="ganesha-svg"
            viewBox="0 0 100 120"
            xmlns="http://www.w3.org/2000/svg"
            width="64"
            height="76"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(212,175,55,0.4))' }}
          >
            <path d="M50 15 L50 30 M42 22 C42 22 50 10 50 10 C50 10 58 22 58 22 M40 28 L60 28 M45 25 L55 25" />
            <path d="M42 35 C30 35 25 50 40 60 C42 61 45 61 47 60" />
            <path d="M58 35 C70 35 75 50 60 60 C58 61 55 61 53 60" />
            <path d="M47 42 C47 42 50 38 53 42 C53 42 55 50 51 62 C47 74 46 82 52 86 C58 90 64 88 66 82 C68 76 65 72 61 72" />
            <path d="M47 46 Q50 52 53 46" fill="#D4AF37" stroke="none" />
            <path d="M50 42 L50 48" />
          </svg>
        </div>

        {/* Shloka in Royal Gold Font */}
        <p className="shloka" style={{ color: '#D4AF37' }}>
          ॐ श्री गणेशाय नमः
        </p>

        {/* Ornament Divider */}
        <div className="divider-ornament">
          <span />
          <svg viewBox="0 0 40 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-3.5">
            <path d="M20 2 L36 10 L20 18 L4 10 Z" stroke="#D4AF37" strokeWidth="1" fill="none" />
          </svg>
          <span />
        </div>

        {/* Couple Names (Centered with Pinyon Script Font) */}
        <h1 className="hero-names">
          <span className="bride-name">{weddingConfig.brideName}</span>
          <span className="ampersand">&amp;</span>
          <span className="groom-name">{weddingConfig.groomName}</span>
        </h1>

        {/* Subtitle in Italic Serif Font */}
        <p className="hero-subtitle">Engagement Ceremony</p>

        {/* Date Display */}
        <div className="hero-date">
          <span className="date-num">{weddingConfig.displayDay}</span>
          <span className="date-sep">·</span>
          <span className="date-num">{weddingConfig.displayMonth}</span>
          <span className="date-sep">·</span>
          <span className="date-num">{weddingConfig.displayYear}</span>
        </div>

        {/* Scroll Button */}
        <a href="#countdown" className="scroll-btn">
          <span>Scroll to Explore</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </a>

      </div>
    </section>
  );
}
