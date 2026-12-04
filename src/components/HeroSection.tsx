import { useRef, useState } from 'react';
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
  const [isMuted, setIsMuted] = useState(false);

  const startClip = () => {
    setPlayingClip(true);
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
    } else {
      videoRef.current.pause();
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
      className="relative min-h-[820px] lg:min-h-[900px] flex items-center overflow-hidden bg-[#090D11] pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Wide natural-light water backdrop */}
      <ResilientImage
        src={SHOW_ASSETS.scenicHeroColdWater}
        alt="Wide editorial fishing backdrop on open water"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
      />

      {/* Directional contrast scrim keeping right-side water & stage luminous */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#090D11]/95 via-[#090D11]/75 to-[#174C68]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090D11] via-transparent to-[#090D11]/60"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial Display Copy (Exact Locked Copy) */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-[2px] w-9 bg-[#F3C928]" aria-hidden="true" />
            <p className="font-display font-semibold text-sm sm:text-base tracking-wide text-[#F3C928]">
              A comedy fishing show hosted by Misty Wiseman
            </p>
          </div>

          <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[72px] leading-[1.01] tracking-[-0.035em] text-white">
            Fishing Is Serious. We&apos;re Not.
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-[19px] leading-[1.7] text-[#EAF3F6]/90 max-w-xl">
            The PRO and the kNOw Show puts a comedian in the boat with some of the best professional bass anglers in the game. You get the laughs, the big fish, and the real knowledge straight from the pros.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onWatchShow}
              className="inline-flex items-center justify-center gap-3 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-base px-8 py-4 rounded-2xl shadow-2xl shadow-[#F3C928]/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <VectorPlayIcon className="w-5 h-5" />
              Watch the Show
            </button>

            <button
              type="button"
              onClick={onBookMisty}
              className="inline-flex items-center justify-center gap-3 bg-white/12 hover:bg-white text-white hover:text-[#090D11] backdrop-blur-xl font-bold text-base px-8 py-4 rounded-2xl shadow-2xl shadow-black/25 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3C928]"
            >
              <VectorCalendarIcon className="w-5 h-5" />
              Book Misty
            </button>
          </div>
        </div>

        {/* Right: Layered Framer/Awwwards Cinema Showcase Stage (No clunky outer box) */}
        <div className="lg:col-span-6 relative">
          {/* Depth accent backdrop photo behind main stage on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -top-6 -right-4 w-56 aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl opacity-75 rotate-[3deg]"
          >
            <ResilientImage
              src={SHOW_ASSETS.photoShawGrigsby}
              alt=""
              loading="eager"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090D11]/85 via-transparent to-transparent" />
          </div>

          <div className="relative lg:mr-10 rounded-3xl overflow-hidden shadow-[0_30px_80px_-15px_rgba(0,0,0,0.75)] bg-[#101820]">
            <div className="relative aspect-[16/10] w-full">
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
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <ResilientImage
                  src={SHOW_ASSETS.photoBoatCatch}
                  alt="Misty Wiseman on a bass boat holding up a big bass, laughing, with water and open sky behind her"
                  loading="eager"
                  className="w-full h-full object-cover object-[center_18%]"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D11]/90 via-[#090D11]/10 to-transparent pointer-events-none"
              />

              {!playingClip && (
                <button
                  type="button"
                  onClick={startClip}
                  aria-label="Play episode clip"
                  className="absolute inset-0 flex items-center justify-center group cursor-pointer"
                >
                  <span className="w-20 h-20 rounded-full bg-[#F3C928] group-hover:scale-110 text-[#090D11] flex items-center justify-center shadow-[0_0_40px_rgba(243,201,40,0.45)] transition-transform duration-200">
                    <VectorPlayIcon className="w-8 h-8 translate-x-0.5" />
                  </span>
                </button>
              )}

              {/* Seamless bottom gradient bar + frameless floating Liquid Glass controls */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display font-bold text-base sm:text-lg text-white leading-tight">
                    On the Water with Misty Wiseman
                  </p>
                  <p className="text-xs sm:text-sm text-[#EAF3F6]/80 mt-0.5">
                    Real pros, big bass &amp; boat-deck comedy
                  </p>
                </div>

                {playingClip && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Pause boat video"
                      className="w-10 h-10 rounded-full bg-[#090D11]/70 hover:bg-[#F3C928] text-white hover:text-[#090D11] backdrop-blur-xl flex items-center justify-center transition-colors duration-150 cursor-pointer"
                    >
                      <Pause className="w-4 h-4 fill-current" />
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute boat video' : 'Mute boat video'}
                      className="w-10 h-10 rounded-full bg-[#090D11]/70 hover:bg-[#F3C928] text-[#F3C928] hover:text-[#090D11] backdrop-blur-xl flex items-center justify-center transition-colors duration-150 cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle architectural scroll anchor */}
      <div
        aria-hidden="true"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 pointer-events-none"
      >
        <span className="w-px h-8 bg-gradient-to-b from-[#F3C928] to-transparent" />
      </div>
    </section>
  );
}
