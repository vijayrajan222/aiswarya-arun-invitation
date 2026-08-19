'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Music, VolumeX } from 'lucide-react';
import { weddingConfig } from '../config';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = () => {
    if (!audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => console.log('Audio autoplay blocked until interaction:', err));
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      startMusic();
    }
  };

  useEffect(() => {
    const handlePlayEvent = () => {
      startMusic();
    };

    window.addEventListener('play-music', handlePlayEvent);
    return () => {
      window.removeEventListener('play-music', handlePlayEvent);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} src={weddingConfig.backgroundMusicUrl} loop preload="auto" />
      <button
        onClick={toggleMusic}
        className="music-toggle"
        aria-label="Toggle background music"
        title={isPlaying ? "Pause Song" : "Play Song"}
      >
        {isPlaying ? <Music className="w-5 h-5 animate-pulse text-gold" /> : <VolumeX className="w-5 h-5 text-gold/60" />}
      </button>
    </div>
  );
}
