import { motion, useReducedMotion } from 'motion/react';
import { SHOW_ASSETS } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import { VectorFishIcon, VectorMicIcon } from './ShowIcons';

interface MeetMistySectionProps {
  onGetToKnowMisty: () => void;
}

export function MeetMistySection({ onGetToKnowMisty }: MeetMistySectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="meet-misty"
      className="relative bg-[#EAF3F6] text-[#101820] py-20 lg:py-28 pb-24 lg:pb-32 border-b border-[#174C68]/15 overflow-hidden"
    >
      {/* Subtle architectural water-blue tone panel behind editorial spread */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 left-0 w-[34%] h-full bg-[#174C68]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Magazine Portrait Composition */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative"
        >
          <div className="relative max-w-[500px] mx-auto lg:mx-0">
            {/* Primary tall boat-dock portrait of Misty */}
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-[0_30px_70px_-15px_rgba(9,13,17,0.4)] bg-[#101820]">
              <ResilientImage
                src={SHOW_ASSETS.photoMattHerren}
                alt="Misty Wiseman standing beside a bass boat smiling"
                fallbackLabel="Misty Wiseman"
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D11]/70 via-transparent to-transparent"
              />
            </div>

            {/* Overlapping editorial catch inset on desktop */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 lg:-right-8 w-44 lg:w-52 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl ring-6 ring-[#EAF3F6] bg-[#101820]">
              <ResilientImage
                src={SHOW_ASSETS.photoShawGrigsby}
                alt="Misty Wiseman laughing on deck with a trophy bass"
                fallbackLabel="Misty with trophy bass"
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Pure Locked Editorial Bio Spread */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pl-6"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <VectorFishIcon className="w-5 h-5 text-[#174C68]" />
            <span className="h-[2px] w-8 bg-[#F3C928]" aria-hidden="true" />
            <p className="font-display font-bold text-base sm:text-lg text-[#174C68]">
              The Big Bass Queen
            </p>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.03] tracking-[-0.03em] text-[#101820]">
            Meet Your Host: Misty Wiseman
          </h2>

          <div className="mt-8 space-y-6 text-base sm:text-lg lg:text-[19px] leading-[1.8] text-[#101820]/85 max-w-[54ch]">
            <p className="border-l-4 border-[#F3C928] pl-5 text-[#101820] font-medium">
              Misty Wiseman is a professional bass angler, a comedian, and a traveling gypsy who&apos;s proud to call Arkansas home. She&apos;s spent years on the water, and somewhere along the way she figured out that the best fishing stories are the ones that make you laugh.
            </p>
            <p>
              That&apos;s what started The PRO and the kNOw Show. Misty wanted to show the fun, human side of the sport while bringing viewers real knowledge from the pros. Today, she takes that same energy off the water and onto the stage as an emcee, seminar host, and public speaker.
            </p>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={onGetToKnowMisty}
              className="inline-flex items-center justify-center gap-3 bg-[#101820] hover:bg-[#174C68] text-white font-bold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-xl shadow-[#174C68]/20 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C68]"
            >
              <VectorMicIcon className="w-4 h-4 text-[#F3C928]" />
              Get to Know Misty
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
