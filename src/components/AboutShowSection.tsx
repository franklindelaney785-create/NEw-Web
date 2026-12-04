import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Pause, Volume2, VolumeX } from 'lucide-react';
import { SHOW_ASSETS } from '../data/showData';
import {
  VectorAnglerProIcon,
  VectorKnowledgeIcon,
  VectorLaughsIcon,
  VectorPlayIcon,
} from './ShowIcons';

const HIGHLIGHTS = [
  {
    icon: VectorAnglerProIcon,
    title: 'Real Pros',
    description: 'top names in bass fishing, in their natural element',
  },
  {
    icon: VectorKnowledgeIcon,
    title: 'Real Knowledge',
    description: 'tips, techniques, and products straight from the people who use them',
  },
  {
    icon: VectorLaughsIcon,
    title: 'Real Laughs',
    description: 'because fishing is more fun when you keep it funny',
  },
];

export function AboutShowSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    if (!nextMuted && videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="about"
      className="bg-[#F7F8F5] border-b border-[#101820]/10 py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Top Asymmetric Editorial Spread: Story Left + Candid Boat Video Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="block h-[3px] w-14 bg-[#F3C928] mb-5" aria-hidden="true" />

            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[60px] leading-[1.03] tracking-[-0.035em] text-[#101820]">
              One Pro. One Comedian. One Boat.
            </h2>

            <div className="mt-8 space-y-6 text-base sm:text-lg lg:text-[19px] leading-[1.78] text-[#101820]/82 max-w-[56ch]">
              <p className="text-[#101820] font-medium">
                Here&apos;s the idea. Misty Wiseman climbs into the boat with a professional angler and spends the day fishing their water, their way. The pro brings the knowledge. Misty brings the questions everyone at home is thinking, and plenty of jokes along the way.
              </p>
              <p>
                The result is a light-hearted bass fishing show that&apos;s just as fun for weekend anglers as it is for serious tournament fans. You&apos;ll see the techniques, the gear, and the stories behind the pros, and you&apos;ll see the side of them you don&apos;t get on tournament day.
              </p>
            </div>
          </motion.div>

          {/* Right Candid Boat Chemistry Reel — Clean, Uncluttered, Properly Centered */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[460px] aspect-[4/4.6] rounded-[28px] overflow-hidden bg-[#090D11] shadow-[0_32px_70px_-18px_rgba(16,24,32,0.28)]">
              <video
                ref={videoRef}
                src={SHOW_ASSETS.aboutVideo}
                autoPlay={!prefersReducedMotion}
                loop
                muted={isMuted}
                playsInline
                preload="auto"
                aria-label="Misty Wiseman and Keith Poche sitting side by side in a bass boat laughing"
                className="w-full h-full object-cover object-[50%_42%]"
              />

              {/* Subtle bottom cinema gradient for readable glass controls */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#090D11]/90 via-[#090D11]/45 to-transparent pointer-events-none"
              />

              {/* Bottom Liquid Glass Player Strip */}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#090D11]/55 backdrop-blur-xl border border-white/15 px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-white truncate">
                    Misty Wiseman &amp; Keith Poche
                  </p>
                  <p className="text-xs text-[#F3C928] truncate mt-0.5">
                    Side by side in the boat
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause boat clip' : 'Play boat clip'}
                    className="w-9 h-9 rounded-full bg-white/12 hover:bg-[#F3C928] text-white hover:text-[#090D11] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <VectorPlayIcon className="w-4 h-4 translate-x-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute boat clip' : 'Mute boat clip'}
                    className="w-9 h-9 rounded-full bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural 3-Column Highlight Strip — Frameless Custom Vector Icons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 lg:mt-16 pt-10 lg:pt-12 border-t border-[#101820]/12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x md:divide-[#101820]/12"
        >
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group flex items-start gap-4 ${
                  idx === 0
                    ? 'md:pr-8 lg:pr-10'
                    : idx === 1
                    ? 'md:px-8 lg:px-10'
                    : 'md:pl-8 lg:pl-10'
                }`}
              >
                <Icon className="w-9 h-9 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105" />
                <div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#101820] group-hover:text-[#174C68] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#101820]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
