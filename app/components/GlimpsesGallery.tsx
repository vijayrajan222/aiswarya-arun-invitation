'use client';

import React, { useEffect } from 'react';

export default function GlimpsesGallery() {
  useEffect(() => {
    // Automatically pause background music when YouTube video plays, and resume when video pauses/ends
    const handleWindowMessage = (event: MessageEvent) => {
      if (typeof event.data === 'string') {
        try {
          const payload = JSON.parse(event.data);
          if (payload.event === 'infoDelivery' && payload.info && payload.info.playerState !== undefined) {
            const playerState = payload.info.playerState;
            const bgAudio = document.querySelector('audio') as HTMLAudioElement;

            if (!bgAudio) return;

            // playerState 1 = PLAYING, 3 = BUFFERING
            if (playerState === 1 || playerState === 3) {
              if (!bgAudio.paused) {
                bgAudio.pause();
              }
            }
            // playerState 2 = PAUSED, 0 = ENDED
            else if (playerState === 2 || playerState === 0) {
              if (bgAudio.paused) {
                bgAudio.play().catch((err) => console.log('Background audio resume prevented:', err));
              }
            }
          }
        } catch {
          // ignore non-JSON messages
        }
      }
    };

    window.addEventListener('message', handleWindowMessage);
    return () => window.removeEventListener('message', handleWindowMessage);
  }, []);

  return (
    <section className="glimpses-section" id="glimpses">
      <div className="section-header">
        <p className="section-tag">Pre-Engagement Glimpses</p>
        <h2 className="section-title">Pre-Engagement Glimpses</h2>
        <div className="divider-line">
          <span />
          <span className="diamond">◆</span>
          <span />
        </div>
      </div>

      <div className="glimpses-container max-w-4xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          
          {/* YOUTUBE SHORTS PORTRAIT CARD (9:16 ASPECT RATIO) */}
          <div className="w-full max-w-[320px] rounded-2xl border-2 border-gold/40 shadow-xl bg-black overflow-hidden group hover:border-gold hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5">
            <div className="relative w-full aspect-[9/16] bg-black">
              <iframe
                id="yt-player"
                src="https://www.youtube-nocookie.com/embed/NtWnl2HONPs?enablejsapi=1&rel=0"
                title="Pre-Engagement Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen={true}
                className="w-full h-full border-0"
              />
            </div>
            <div className="p-3 text-center bg-cream-mid/90 border-t border-gold/20">
              <p className="font-serif italic text-blue-deep font-semibold text-base">
                Pre-Engagement Video
              </p>
            </div>
          </div>

          {/* MATCHING PORTRAIT PHOTO CARD (9:16 ASPECT RATIO) */}
          <div className="w-full max-w-[320px] rounded-2xl border-2 border-gold/40 shadow-xl bg-white overflow-hidden group hover:border-gold hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5">
            <div className="relative w-full aspect-[9/16] overflow-hidden bg-cream-mid">
              <img
                src="/glimpse-2.jpg"
                alt="Pre-Engagement Moment"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-3 text-center bg-cream-mid/90 border-t border-gold/20">
              <p className="font-serif italic text-blue-deep font-semibold text-base">
                Pre-Engagement Moment
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
