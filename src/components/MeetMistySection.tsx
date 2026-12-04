import { SHOW_ASSETS } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import { VectorFishIcon, VectorMicIcon } from './ShowIcons';

interface MeetMistySectionProps {
  onGetToKnowMisty: () => void;
}

export function MeetMistySection({ onGetToKnowMisty }: MeetMistySectionProps) {
  return (
    <section
      id="meet-misty"
      className="bg-[#EAF3F6] text-[#101820] py-24 lg:py-32 border-b border-[#174C68]/15"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="relative max-w-[440px] mx-auto lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-5 right-6 bottom-6 rounded-3xl bg-[#174C68]"
            />

            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl bg-[#101820]">
              <ResilientImage
                src={SHOW_ASSETS.photoMattHerren}
                alt="Misty Wiseman at the boat with a confident, friendly smile"
                fallbackLabel="Misty Wiseman"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#090D11]/70 backdrop-blur-xl px-4 py-3 text-white flex items-center justify-between gap-3">
                <div>
                  <p className="font-display font-bold text-sm text-[#F3C928]">
                    The Big Bass Queen
                  </p>
                  <p className="text-xs text-[#EAF3F6]/85 mt-0.5">
                    Arkansas Native · Bass Angler &amp; Comedian
                  </p>
                </div>
                <VectorFishIcon className="w-6 h-6 text-[#4D9FC1] shrink-0" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-[2px] w-8 bg-[#F3C928]" aria-hidden="true" />
            <p className="font-display font-bold text-base sm:text-lg text-[#174C68]">
              The Big Bass Queen
            </p>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-[#101820]">
            Meet Your Host: Misty Wiseman
          </h2>

          <div className="mt-7 space-y-5 text-base sm:text-lg leading-[1.75] text-[#101820]/85 max-w-2xl">
            <p>
              Misty Wiseman is a professional bass angler, a comedian, and a traveling gypsy who&apos;s proud to call Arkansas home. She&apos;s spent years on the water, and somewhere along the way she figured out that the best fishing stories are the ones that make you laugh.
            </p>
            <p>
              That&apos;s what started The PRO and the kNOw Show. Misty wanted to show the fun, human side of the sport while bringing viewers real knowledge from the pros. Today, she takes that same energy off the water and onto the stage as an emcee, seminar host, and public speaker.
            </p>
          </div>

          <div className="mt-9 pt-7 border-t border-[#174C68]/20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-xl">
            <div>
              <p className="text-xs font-semibold text-[#174C68]">Home Base</p>
              <p className="mt-1 font-display font-bold text-base text-[#101820]">Arkansas</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#174C68]">On the Water</p>
              <p className="mt-1 font-display font-bold text-base text-[#101820]">Bass Pro &amp; Host</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#174C68]">On the Mic</p>
              <p className="mt-1 font-display font-bold text-base text-[#101820]">Emcee &amp; Speaker</p>
            </div>
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={onGetToKnowMisty}
              className="inline-flex items-center justify-center gap-2.5 bg-[#101820] hover:bg-[#174C68] text-white font-bold text-sm px-8 py-4 rounded-2xl shadow-lg shadow-[#174C68]/15 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              <VectorMicIcon className="w-4 h-4 text-[#F3C928]" />
              Get to Know Misty
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
