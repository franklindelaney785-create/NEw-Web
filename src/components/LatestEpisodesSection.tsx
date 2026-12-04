import { useState } from 'react';
import {
  EPISODES,
  SHOW_ASSETS,
  SOCIAL_LINKS,
  type EpisodeCategory,
  type EpisodeItem,
} from '../data/showData';
import { filterEpisodes } from '../lib/showLogic';
import { ResilientImage } from './ResilientImage';
import {
  VectorPlayIcon,
  VectorWavesIcon,
  VectorYouTubeSolidIcon,
} from './ShowIcons';

interface LatestEpisodesSectionProps {
  onSelectEpisode: (episode: EpisodeItem) => void;
}

const CATEGORIES: EpisodeCategory[] = ['All', 'Legends', 'Bass Boat', 'Shoreline & Coastal'];

export function LatestEpisodesSection({ onSelectEpisode }: LatestEpisodesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<EpisodeCategory>('All');
  const visibleEpisodes = filterEpisodes(EPISODES, selectedCategory, '').slice(0, 3);
  const [leadEpisode, ...secondaryEpisodes] = visibleEpisodes;
  const useEditorialSpread = visibleEpisodes.length === 3 && leadEpisode;

  return (
    <section
      id="episodes"
      className="relative bg-[#090D11] text-white py-24 lg:py-32 border-b border-white/10 overflow-hidden"
    >
      <ResilientImage
        src={SHOW_ASSETS.scenicWaterBackdrop}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#090D11]/92 via-[#101820]/85 to-[#090D11]/96 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-white">
              Fresh Off the Water
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#EAF3F6]/80">
              Catch the newest episodes of The PRO and the kNOw Show. New pros, new water, and new laughs every time.
            </p>
          </div>

          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-7 py-4 rounded-2xl shadow-xl shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <VectorYouTubeSolidIcon className="w-5 h-5" />
            Watch on YouTube
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Filter episodes by category"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white/10 backdrop-blur-xl rounded-2xl mb-12"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#F3C928] text-[#090D11]'
                    : 'text-[#EAF3F6]/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {useEditorialSpread ? (
          <div className="space-y-7">
            {/* Lead Widescreen Cinema Feature Card */}
            <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#101820]/90 backdrop-blur-xl shadow-2xl shadow-black/40">
              <button
                type="button"
                onClick={() => onSelectEpisode(leadEpisode)}
                aria-label={`Play episode: ${leadEpisode.title}`}
                className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#090D11] text-left cursor-pointer"
              >
                <ResilientImage
                  src={leadEpisode.thumbnail}
                  alt={leadEpisode.thumbnailAlt}
                  fallbackLabel={leadEpisode.proName}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090D11]/90 via-[#090D11]/20 to-transparent"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-18 h-18 rounded-full bg-[#F3C928] group-hover:scale-110 text-[#090D11] flex items-center justify-center shadow-[0_0_35px_rgba(243,201,40,0.4)] transition-transform duration-200">
                    <VectorPlayIcon className="w-7 h-7 translate-x-0.5" />
                  </span>
                </div>
                <p className="absolute bottom-5 left-6 font-display font-extrabold text-2xl sm:text-3xl text-white drop-shadow">
                  {leadEpisode.proName}
                </p>
              </button>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#4D9FC1] tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <VectorWavesIcon className="w-4 h-4 text-[#4D9FC1]" />
                      {leadEpisode.water}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadEpisode.duration}</span>
                  </div>
                  <h3 className="mt-4 font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                    {leadEpisode.title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.7] text-[#EAF3F6]/80">
                    {leadEpisode.summary}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectEpisode(leadEpisode)}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-7 py-3.5 rounded-2xl shadow-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <VectorPlayIcon className="w-4 h-4" />
                    Watch Episode
                  </button>
                </div>
              </div>
            </article>

            {/* Two Cinema Cards Side-by-Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {secondaryEpisodes.map((episode) => (
                <article
                  key={episode.id}
                  className="group relative rounded-3xl overflow-hidden bg-[#101820]/90 flex flex-col justify-between shadow-xl shadow-black/30"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectEpisode(episode)}
                      aria-label={`Play episode: ${episode.title}`}
                      className="relative block w-full aspect-video overflow-hidden bg-[#090D11] text-left cursor-pointer"
                    >
                      <ResilientImage
                        src={episode.thumbnail}
                        alt={episode.thumbnailAlt}
                        fallbackLabel={episode.proName}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#090D11]/92 via-[#090D11]/20 to-transparent"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-15 h-15 rounded-full bg-[#090D11]/70 group-hover:bg-[#F3C928] text-white group-hover:text-[#090D11] backdrop-blur-xl flex items-center justify-center shadow-2xl transition-all duration-200 group-hover:scale-105">
                          <VectorPlayIcon className="w-6 h-6 translate-x-0.5" />
                        </span>
                      </div>
                      <p className="absolute bottom-4 left-5 font-display font-extrabold text-xl text-white drop-shadow">
                        {episode.proName}
                      </p>
                    </button>

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4D9FC1] tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <VectorWavesIcon className="w-3.5 h-3.5 text-[#4D9FC1]" />
                          {episode.water}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{episode.duration}</span>
                      </div>
                      <h3 className="mt-3 font-display font-bold text-xl text-white leading-snug">
                        {episode.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.7] text-[#EAF3F6]/75">
                        {episode.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-7">
                    <button
                      type="button"
                      onClick={() => onSelectEpisode(episode)}
                      className="inline-flex items-center justify-center gap-2 bg-white/10 group-hover:bg-[#F3C928] text-white group-hover:text-[#090D11] font-bold text-sm px-6 py-3 rounded-2xl transition-colors duration-200 cursor-pointer"
                    >
                      <VectorPlayIcon className="w-4 h-4" />
                      Watch Episode
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visibleEpisodes.map((episode) => (
              <article
                key={episode.id}
                className="group relative rounded-3xl overflow-hidden bg-[#101820]/90 flex flex-col justify-between shadow-xl shadow-black/30"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectEpisode(episode)}
                    aria-label={`Play episode: ${episode.title}`}
                    className="relative block w-full aspect-video overflow-hidden bg-[#090D11] text-left cursor-pointer"
                  >
                    <ResilientImage
                      src={episode.thumbnail}
                      alt={episode.thumbnailAlt}
                      fallbackLabel={episode.proName}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#090D11]/92 via-[#090D11]/20 to-transparent"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-15 h-15 rounded-full bg-[#090D11]/70 group-hover:bg-[#F3C928] text-white group-hover:text-[#090D11] backdrop-blur-xl flex items-center justify-center shadow-2xl transition-all duration-200 group-hover:scale-105">
                        <VectorPlayIcon className="w-6 h-6 translate-x-0.5" />
                      </span>
                    </div>
                    <p className="absolute bottom-4 left-5 font-display font-extrabold text-xl text-white drop-shadow">
                      {episode.proName}
                    </p>
                  </button>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4D9FC1] tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <VectorWavesIcon className="w-3.5 h-3.5 text-[#4D9FC1]" />
                        {episode.water}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{episode.duration}</span>
                    </div>
                    <h3 className="mt-3 font-display font-bold text-xl text-white leading-snug">
                      {episode.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-[#EAF3F6]/75">
                      {episode.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-7">
                  <button
                    type="button"
                    onClick={() => onSelectEpisode(episode)}
                    className="inline-flex items-center justify-center gap-2 bg-white/10 group-hover:bg-[#F3C928] text-white group-hover:text-[#090D11] font-bold text-sm px-6 py-3 rounded-2xl transition-colors duration-200 cursor-pointer"
                  >
                    <VectorPlayIcon className="w-4 h-4" />
                    Watch Episode
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
