import { Mail } from 'lucide-react';
import { SHOW_ASSETS } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import { VectorCalendarIcon } from './ShowIcons';

interface FinalCtaSectionProps {
  onBookMisty: () => void;
  onGetInTouch: () => void;
}

export function FinalCtaSection({ onBookMisty, onGetInTouch }: FinalCtaSectionProps) {
  return (
    <section className="relative bg-[#090D11] text-white py-28 lg:py-36 overflow-hidden">
      <ResilientImage
        src={SHOW_ASSETS.scenicSunsetBoat}
        alt="Wide sunset reflection over calm water with a boat in frame"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#090D11]/90 via-[#101820]/70 to-[#090D11]/60"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl rounded-3xl bg-[#090D11]/55 backdrop-blur-xl p-8 sm:p-12 lg:p-14 shadow-2xl">
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-white">
            Got an Event, a Question, or a Fish Story?
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-[1.7] text-[#EAF3F6]/90 max-w-2xl">
            Whether you want to book Misty, be a guest on the show, partner with the show, or just say hello, we&apos;d love to hear from you.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookMisty}
              className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-base px-8 py-4 rounded-2xl shadow-xl shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <VectorCalendarIcon className="w-5 h-5" />
              Book Misty
            </button>
            <button
              type="button"
              onClick={onGetInTouch}
              className="inline-flex items-center justify-center gap-2.5 bg-white/14 hover:bg-white text-white hover:text-[#090D11] backdrop-blur-md font-bold text-base px-8 py-4 rounded-2xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
