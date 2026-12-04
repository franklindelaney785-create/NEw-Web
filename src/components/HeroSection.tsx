import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pause, Volume2, VolumeX } from 'lucide-react';
import { SHOW_ASSETS } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import { VectorCalendarIcon, VectorPlayIcon } from './ShowIcons';

interface HeroSectionProps {
  onWatchShow: () => void;
  onBookMisty: () => void;
}

export function HeroSection({ onWatchShow, onBookMisty }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playingClip, setPlayingClip] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const startClip = () => {
    setPlayingClip(true);
    setIsPaused(false);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.muted = isMuted;
        videoRef.current.play().catch(() => {});
      }
    }, 30);
  };

  const togglePlay = () => {
    if (!playingClip) {
      startClip();
      return;
    }
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPaused(false);
    } else {
      videoRef.current.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[720px] lg:min-h-[92vh] lg:max-h-[1040px] flex flex-col justify-between overflow-hidden bg-[#090D11] pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pb-16"
    >
      {/* Full-bleed daylight photography canvas of Misty on the bass boat holding a big bass with water and sky */}
      {playingClip ? (
        <video
          ref={videoRef}
          src={SHOW_ASSETS.heroVideo}
          poster={SHOW_ASSETS.photoBoatCatch}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          aria-label="Misty Wiseman on a bass boat joking with a professional angler"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <ResilientImage
            src={SHOW_ASSETS.photoBoatCatch}
            alt="Misty Wiseman on a bass boat holding up a big bass, laughing, with water and open sky behind her"
            loading="eager"
            className="w-full h-full object-cover object-[50%_18%] sm:object-[center_18%]"
          />
        </motion.div>
      )}

      {/* Subtle top sky scrim preserving bright daylight center while keeping navigation ultra-legible */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#090D11]/70 via-[#090D11]/30 to-transparent pointer-events-none"
      />

      {/* Atmospheric lower-third dark water vignette anchoring Awwwards typography cleanly below faces */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[72%] lg:h-[60%] bg-gradient-to-t from-[#090D11] via-[#090D11]/82 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#090D11]/70 via-[#090D11]/25 to-transparent pointer-events-none"
      />

      {/* Top Breathing Spacer: Keeps faces, bass, treeline & sunlit open water unobstructed */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 pt-4 sm:pt-8 flex items-start justify-end">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#090D11]/50 backdrop-blur-xl border border-white/15 p-1.5 shadow-xl shadow-black/25">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playingClip && !isPaused ? 'Pause boat video' : 'Play episode clip'}
            className="inline-flex items-center gap-2 rounded-full bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-xs px-4 py-2 transition-colors duration-150 cursor-pointer"
          >
            {playingClip && !isPaused ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <VectorPlayIcon className="w-3.5 h-3.5" />
            )}
            <span>{playingClip && !isPaused ? 'Pause Clip' : 'Play Clip'}</span>
          </button>

          {playingClip && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute boat video' : 'Mute boat video'}
              className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center transition-colors duration-150 cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Lower-Third Awwwards Editorial Baseline Grid */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 mt-28 sm:mt-56 lg:mt-0"
      >
        <div className="pt-8 border-t border-white/20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left Display Lockup (Exact Client Copy) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-[#F3C928]" aria-hidden="true" />
              <p className="font-display font-semibold text-sm sm:text-base tracking-wide text-[#F3C928]">
                A comedy fishing show hosted by Misty Wiseman
              </p>
            </div>

            <h1 className="font-display font-extrabold text-[44px] sm:text-6xl xl:text-[76px] leading-[0.98] tracking-[-0.04em] text-white">
              Fishing Is Serious. We&apos;re Not.
            </h1>
          </div>

          {/* Right Narrative + Action Pair (Exact Client Copy) */}
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-base sm:text-[17px] leading-[1.68] text-[#EAF3F6]/92">
              The PRO and the kNOw Show puts a comedian in the boat with some of the best professional bass anglers in the game. You get the laughs, the big fish, and the real knowledge straight from the pros.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onWatchShow}
                className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm sm:text-base px-7 py-4 rounded-2xl shadow-2xl shadow-black/40 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <VectorPlayIcon className="w-4 h-4" />
                Watch the Show
              </button>

              <button
                type="button"
                onClick={onBookMisty}
                className="inline-flex items-center justify-center gap-2.5 bg-white/14 hover:bg-white text-white hover:text-[#090D11] backdrop-blur-xl border border-white/25 font-bold text-sm sm:text-base px-7 py-4 rounded-2xl shadow-2xl shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3C928]"
              >
                <VectorCalendarIcon className="w-4 h-4" />
                Book Misty
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
