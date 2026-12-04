import { useRef, useState } from 'react';
import { Pause, Volume2, VolumeX } from 'lucide-react';
import { SHOW_ASSETS } from '../data/showData';
import { ResilientImage } from './ResilientImage';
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
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  };

  return (
    <section id="about" className="bg-[#F7F8F5] border-b border-[#101820]/10 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-[#101820]">
            One Pro. One Comedian. One Boat.
          </h2>

          <div className="mt-7 space-y-5 text-base sm:text-lg leading-[1.75] text-[#101820]/80">
            <p>
              Here&apos;s the idea. Misty Wiseman climbs into the boat with a professional angler and spends the day fishing their water, their way. The pro brings the knowledge. Misty brings the questions everyone at home is thinking, and plenty of jokes along the way.
            </p>
            <p>
              The result is a light-hearted bass fishing show that&apos;s just as fun for weekend anglers as it is for serious tournament fans. You&apos;ll see the techniques, the gear, and the stories behind the pros, and you&apos;ll see the side of them you don&apos;t get on tournament day.
            </p>
          </div>

          {/* Frameless solid duotone vector highlights — zero background box or border */}
          <div className="mt-10 divide-y divide-[#101820]/10 border-t border-b border-[#101820]/10">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="py-5 flex items-start gap-4">
                  <Icon className="w-8 h-8 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#101820]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#101820]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[540px]">
            <div className="hidden sm:block absolute -left-8 -bottom-8 w-56 aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl z-20 bg-[#101820] ring-4 ring-[#F7F8F5]">
              <ResilientImage
                src={SHOW_ASSETS.scenicCast}
                alt="Angler casting across misty open water"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:ml-10 rounded-3xl overflow-hidden bg-[#101820] shadow-2xl">
              <div className="relative aspect-[4/5] bg-[#090D11]">
                <video
                  ref={videoRef}
                  src={SHOW_ASSETS.aboutVideo}
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Misty Wiseman and Keith Poche sitting side by side in a bass boat laughing"
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-cover object-top"
                />

                {!isPlaying && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090D11]/85 via-[#090D11]/20 to-transparent flex items-center justify-center">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Play boat comedy clip with Keith Poche"
                      className="inline-flex items-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-6 py-3.5 rounded-2xl shadow-xl transition-transform duration-150 hover:scale-105 cursor-pointer"
                    >
                      <VectorPlayIcon className="w-4 h-4" />
                      Watch Boat Chemistry
                    </button>
                  </div>
                )}

                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause boat clip' : 'Play boat clip'}
                    className="w-10 h-10 rounded-full bg-[#090D11]/65 backdrop-blur-xl text-white hover:text-[#F3C928] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <VectorPlayIcon className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute boat clip' : 'Mute boat clip'}
                    className="w-10 h-10 rounded-full bg-[#090D11]/65 backdrop-blur-xl text-white hover:text-[#F3C928] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4 sm:left-48 rounded-2xl bg-[#090D11]/65 backdrop-blur-xl px-4 py-3 text-white">
                  <p className="font-display font-semibold text-sm">
                    Misty Wiseman &amp; Keith Poche
                  </p>
                  <p className="text-xs text-[#EAF3F6]/80 mt-0.5">
                    Candid moment in the boat between casts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
