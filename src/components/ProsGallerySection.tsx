import { GUEST_PROS, type GuestPro } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import { VectorPlayIcon } from './ShowIcons';

interface ProsGallerySectionProps {
  onSelectGuest: (guest: GuestPro) => void;
  onSeeAllEpisodes: () => void;
}

export function ProsGallerySection({ onSelectGuest, onSeeAllEpisodes }: ProsGallerySectionProps) {
  return (
    <section
      className="relative bg-[#101820] text-white py-24 lg:py-32 border-b border-white/10 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 70% 50% at 80% 0%, rgba(23, 76, 104, 0.35), transparent 70%)',
      }}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-white">
              They Brought the Skills. We Brought the Jokes.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#EAF3F6]/80">
              Some of the biggest names in bass fishing have shared a boat, a few secrets, and a whole lot of laughs on the show.
            </p>
          </div>
          <button
            type="button"
            onClick={onSeeAllEpisodes}
            className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-7 py-4 rounded-2xl shadow-xl shadow-black/25 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <VectorPlayIcon className="w-4 h-4" />
            See All Episodes
          </button>
        </div>

        {/* Clean, even 5-column uniform editorial monolith cards — zero boxed inner frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GUEST_PROS.map((pro) => (
            <button
              key={pro.id}
              type="button"
              onClick={() => onSelectGuest(pro)}
              className="group relative text-left rounded-3xl overflow-hidden bg-[#090D11] aspect-[3/4] flex flex-col justify-end shadow-2xl shadow-black/40 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3C928]"
            >
              <ResilientImage
                src={pro.image}
                alt={pro.imageAlt}
                fallbackLabel={pro.name}
                className={`absolute inset-0 w-full h-full object-cover ${
                  pro.objectPosition ?? 'object-top'
                } transition-transform duration-500 group-hover:scale-[1.06] motion-reduce:transition-none`}
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D11] via-[#090D11]/45 to-transparent transition-opacity duration-300"
              />

              {/* Frameless vector play glyph appearing subtly on hover */}
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F3C928] text-[#090D11] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 shadow-lg"
              >
                <VectorPlayIcon className="w-4 h-4 translate-x-0.5" />
              </span>

              <div className="relative z-10 p-6">
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-7 group-hover:w-12 bg-[#F3C928] mb-3 transition-all duration-200"
                />
                <h3 className="font-display font-bold text-xl text-white group-hover:text-[#F3C928] transition-colors duration-150 leading-tight">
                  {pro.name}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#EAF3F6]/85">
                  {pro.tagline}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
