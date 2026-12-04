import { useState, type ComponentType } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SERVICE_OFFERINGS, type ServiceOffering } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import {
  VectorCalendarIcon,
  VectorFishIcon,
  VectorMicIcon,
  VectorStageIcon,
} from './ShowIcons';

interface BookingServicesSectionProps {
  onBookService: (serviceTitle: 'Emcee' | 'Fishing Seminars' | 'Public Speaking') => void;
}

const SERVICE_ICONS: Record<ServiceOffering['id'], ComponentType<{ className?: string }>> = {
  emcee: VectorMicIcon,
  seminars: VectorFishIcon,
  speaking: VectorStageIcon,
};

export function BookingServicesSection({ onBookService }: BookingServicesSectionProps) {
  const [activeId, setActiveId] = useState<ServiceOffering['id']>('emcee');
  const prefersReducedMotion = useReducedMotion();

  const mapServiceTitle = (
    id: ServiceOffering['id']
  ): 'Emcee' | 'Fishing Seminars' | 'Public Speaking' => {
    if (id === 'emcee') return 'Emcee';
    if (id === 'seminars') return 'Fishing Seminars';
    return 'Public Speaking';
  };

  const activeService =
    SERVICE_OFFERINGS.find((item) => item.id === activeId) ?? SERVICE_OFFERINGS[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id];

  return (
    <section
      id="book-misty"
      className="bg-white border-b border-[#101820]/10 py-20 lg:py-24"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-8 lg:pb-10 border-b border-[#101820]/12">
          <div className="lg:col-span-8">
            <span className="block h-[3px] w-14 bg-[#F3C928] mb-4" aria-hidden="true" />
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] leading-[1.04] tracking-[-0.03em] text-[#101820]">
              Bring the Fun to Your Next Fishing Event
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.65] text-[#101820]/80 max-w-[58ch]">
              Misty brings the same energy you see on the show to tournaments, fishing expos, banquets, and outdoor events. Whether you need someone to run the stage, teach a room full of anglers, or keep a crowd laughing, she&apos;s ready to grab the mic.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onBookService(mapServiceTitle(activeService.id))}
              className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-xl shadow-black/10 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
            >
              <VectorCalendarIcon className="w-4 h-4" />
              Book Misty
            </button>
          </div>
        </div>

        {/* Framer Split Interactive Feature Stage + Visual Showcase */}
        <div className="pt-8 lg:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 3 Architectural Editorial Rows — All Descriptions Always Readable & Interactive */}
          <div className="lg:col-span-7 divide-y divide-[#101820]/12 border-b border-[#101820]/12">
            {SERVICE_OFFERINGS.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const isSelected = service.id === activeService.id;

              return (
                <article
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`relative py-6 lg:py-7 px-5 sm:px-6 -mx-5 sm:-mx-6 rounded-2xl transition-colors duration-200 ${
                    isSelected ? 'bg-[#F7F8F5]' : 'hover:bg-[#F7F8F5]/70'
                  }`}
                >
                  {/* Active Gold Accent Rail */}
                  <span
                    aria-hidden="true"
                    className={`hidden sm:block absolute left-0 top-6 bottom-6 w-[3px] rounded-full transition-colors duration-200 ${
                      isSelected ? 'bg-[#F3C928]' : 'bg-transparent'
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                    <div className="flex items-start gap-4 min-w-0">
                      {/* Frameless custom solid vector icon */}
                      <Icon
                        className={`w-8 h-8 shrink-0 mt-1 transition-colors duration-200 ${
                          isSelected ? 'text-[#174C68]' : 'text-[#101820]/50'
                        }`}
                      />

                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => setActiveId(service.id)}
                          aria-pressed={isSelected}
                          className="text-left group/title cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174C68] rounded"
                        >
                          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#101820] group-hover/title:text-[#174C68] transition-colors">
                            {service.title}
                          </h3>
                        </button>

                        <p className="mt-2 text-sm sm:text-base leading-[1.65] text-[#101820]/80 max-w-xl">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 sm:pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(service.id);
                          onBookService(mapServiceTitle(service.id));
                        }}
                        className={`inline-flex items-center justify-center gap-2 font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-150 whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-[#101820] hover:bg-[#174C68] text-white shadow-md shadow-[#101820]/15'
                            : 'bg-[#EAF3F6] hover:bg-[#F3C928] text-[#101820]'
                        }`}
                      >
                        <VectorCalendarIcon className="w-4 h-4" />
                        Book Misty
                      </button>
                    </div>
                  </div>

                  {/* Mobile inline photo so mobile users see authentic event photography per service */}
                  <div className="mt-5 lg:hidden aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#101820]">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackLabel={service.title}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right (Desktop): Tall Framer Photography Showcase Stage + Interactive Preview Filmstrip */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 space-y-3.5">
            <div className="relative aspect-[4/3.6] w-full rounded-3xl overflow-hidden bg-[#101820] shadow-[0_32px_70px_-18px_rgba(16,24,32,0.3)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={prefersReducedMotion ? false : { opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.4 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <ResilientImage
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    fallbackLabel={activeService.title}
                    loading="eager"
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090D11]/90 via-[#090D11]/20 to-transparent pointer-events-none"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="flex items-center gap-3 mb-1.5">
                  <ActiveIcon className="w-5 h-5 text-[#F3C928] shrink-0" />
                  <p className="font-display font-bold text-xl leading-tight">
                    {activeService.title}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-[#EAF3F6]/85 line-clamp-2">
                  {activeService.imageAlt}
                </p>
              </div>
            </div>

            {/* 3-Thumbnail Live Switcher Strip — All 3 Service Photographs Visible Above Fold */}
            <div className="grid grid-cols-3 gap-3">
              {SERVICE_OFFERINGS.map((service) => {
                const isSelected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-label={`Preview ${service.title}`}
                    className={`relative aspect-[16/10] rounded-xl overflow-hidden bg-[#101820] text-left transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-[#F3C928] ring-offset-2'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.title}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#090D11]/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-1.5 left-2 right-2 font-display font-semibold text-xs text-white truncate">
                      {service.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
