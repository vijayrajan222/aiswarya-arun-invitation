'use client';

import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import ParticlesBg from './components/ParticlesBg';
import ArchHero from './components/ArchHero';
import CountdownSection from './components/CountdownSection';
import InvitationCard from './components/InvitationCard';
import CoupleSection from './components/CoupleSection';
import EventSection from './components/EventSection';
import GlimpsesGallery from './components/GlimpsesGallery';
import Footer from './components/Footer';
import MusicToggle from './components/MusicToggle';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
    }
  }, [isOpen]);

  return (
    <main className="min-h-screen bg-cream text-text-dark relative selection:bg-gold selection:text-blue-deep">
      
      {/* Preloader */}
      <Preloader />

      {/* Floating Golden Particles */}
      <ParticlesBg />

      {/* Floating Audio Controls */}
      <MusicToggle />

      {/* Hero Section with Signature Arch Door Reveal */}
      <ArchHero isOpen={isOpen} onOpen={() => setIsOpen(true)} />

      {/* Main Website Content (Mounted & Visible ONLY after door is opened) */}
      {isOpen && (
        <div className="relative z-10 animate-fade-in">
          {/* Countdown */}
          <CountdownSection />

          {/* Invitation Card */}
          <InvitationCard />

          {/* Couple & Family Cards */}
          <CoupleSection />

          {/* Event Details */}
          <EventSection />

          {/* Glimpses Gallery */}
          <GlimpsesGallery />

          {/* Footer */}
          <Footer />
        </div>
      )}

    </main>
  );
}