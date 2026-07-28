'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const playAudio = async () => {
      if (!audioRef.current) return;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (err) {
        console.log('Autoplay waiting for first touch/click interaction:', err);
      }
    };

    // Attempt immediate playback on website load
    playAudio();

    // Browser Autoplay Policy Fallback: unlock audio on first touch, click, or scroll anywhere on the page
    const handleFirstUserInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => console.log('Audio play error:', err));
      }
    };

    window.addEventListener('click', handleFirstUserInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstUserInteraction, { once: true });
    window.addEventListener('scroll', handleFirstUserInteraction, { once: true });
    window.addEventListener('pointerdown', handleFirstUserInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstUserInteraction);
      window.removeEventListener('touchstart', handleFirstUserInteraction);
      window.removeEventListener('scroll', handleFirstUserInteraction);
      window.removeEventListener('pointerdown', handleFirstUserInteraction);
    };
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((e) => {
          console.log('Audio playback error:', e);
        });
    }
  };

  return (
    <>
      {/* Background Audio element */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        autoPlay
        playsInline
      >
        <source src="/audio/murari.mp3" type="audio/mpeg" />
        <source src="/audio/alanati_ramachandrudu.mp3" type="audio/mpeg" />
      </audio>

      {/* Floating Mute/Unmute Control Button */}
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={toggleSound}
          type="button"
          aria-label={isPlaying ? "Mute Background Music" : "Unmute Background Music"}
          className={`flex items-center space-x-3 bg-wedding-maroon-dark text-wedding-gold px-4 py-3 rounded-full border-2 border-wedding-gold shadow-2xl hover:scale-105 transition-all duration-300 group ${
            !isPlaying ? 'animate-bounce border-amber-300 ring-4 ring-wedding-gold/40' : ''
          }`}
        >
          <div className={`p-1.5 rounded-full bg-wedding-gold/20 text-wedding-gold ${isPlaying ? 'animate-spin' : ''}`}>
            <Music className="w-4 h-4" />
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[10px] font-extrabold uppercase tracking-widest leading-none text-amber-200">
              {isPlaying ? '🔊 Music Playing' : '🔇 Tap to Unmute'}
            </span>
            <span className="text-xs font-bold text-wedding-gold font-telugu tracking-wide">
              అలనాటి రామచంద్రుడు
            </span>
          </div>

          {isPlaying ? (
            <Volume2 className="w-5 h-5 text-emerald-400 animate-pulse ml-1" />
          ) : (
            <VolumeX className="w-5 h-5 text-amber-300 ml-1 animate-pulse" />
          )}
        </button>
      </div>
    </>
  );
}
