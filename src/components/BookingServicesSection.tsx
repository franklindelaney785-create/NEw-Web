import type { ComponentType } from 'react';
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
  const mapServiceTitle = (
    id: ServiceOffering['id']
  ): 'Emcee' | 'Fishing Seminars' | 'Public Speaking' => {
    if (id === 'emcee') return 'Emcee';
    if (id === 'seminars') return 'Fishing Seminars';
    return 'Public Speaking';
  };

  return (
    <section id="book-misty" className="bg-white border-b border-[#101820]/10 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-[#101820]">
              Bring the Fun to Your Next Fishing Event
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#101820]/80">
              Misty brings the same energy you see on the show to tournaments, fishing expos, banquets, and outdoor events. Whether you need someone to run the stage, teach a room full of anglers, or keep a crowd laughing, she&apos;s ready to grab the mic.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookService('Emcee')}
            className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-8 py-4 rounded-2xl shadow-xl shadow-black/10 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <VectorCalendarIcon className="w-4 h-4" />
            Book Misty
          </button>
        </div>

        {/* Framer Full-Bleed Architectural Event Panels — zero boxy SaaS frames */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_OFFERINGS.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            return (
              <div
                key={service.id}
                className="group relative min-h-[460px] lg:min-h-[520px] rounded-3xl overflow-hidden bg-[#101820] flex flex-col justify-end shadow-xl shadow-[#101820]/15"
              >
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackLabel={service.title}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transition-none"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090D11] via-[#090D11]/75 to-[#090D11]/15"
                />

                <div className="relative z-10 p-7 sm:p-8 flex flex-col items-start">
                  {/* Frameless solid vector icon directly on surface */}
                  <Icon className="w-8 h-8 text-[#F3C928] mb-4" />

                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-[1.65] text-[#EAF3F6]/90">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onBookService(mapServiceTitle(service.id))}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2.5 bg-white/15 group-hover:bg-[#F3C928] text-white group-hover:text-[#090D11] backdrop-blur-xl font-bold text-sm px-6 py-3.5 rounded-2xl transition-colors duration-200 cursor-pointer"
                  >
                    <VectorCalendarIcon className="w-4 h-4" />
                    Book Misty
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
