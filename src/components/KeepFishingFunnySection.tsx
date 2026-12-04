import { SOCIAL_LINKS, SOCIAL_POSTS, type SocialPost } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import {
  VectorInstagramBrandIcon,
  VectorPlayIcon,
  VectorTikTokBrandIcon,
  VectorYouTubeBrandIcon,
} from './ShowIcons';

interface KeepFishingFunnySectionProps {
  onSelectPost: (post: SocialPost) => void;
}

export function KeepFishingFunnySection({ onSelectPost }: KeepFishingFunnySectionProps) {
  return (
    <section className="bg-white border-b border-[#101820]/10 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-[#101820]">
              Keep Fishing Funny
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#101820]/80">
              The fun doesn&apos;t stop when the episode ends. Follow along for behind-the-scenes moments, short clips, and the laughs that didn&apos;t make the final cut.
            </p>
          </div>

          {/* Frameless, borderless vector social brand links — zero pill or box containers */}
          <div className="flex flex-wrap items-center gap-7 shrink-0">
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-display font-bold text-[#101820] hover:text-[#174C68] py-1 border-b-2 border-transparent hover:border-[#F3C928] transition-all duration-150"
            >
              <VectorYouTubeBrandIcon className="w-6 h-6 transition-transform duration-150 group-hover:scale-110" />
              <span>YouTube</span>
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-display font-bold text-[#101820] hover:text-[#174C68] py-1 border-b-2 border-transparent hover:border-[#F3C928] transition-all duration-150"
            >
              <VectorInstagramBrandIcon className="w-6 h-6 transition-transform duration-150 group-hover:scale-110" />
              <span>Instagram</span>
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-display font-bold text-[#101820] hover:text-[#174C68] py-1 border-b-2 border-transparent hover:border-[#F3C928] transition-all duration-150"
            >
              <VectorTikTokBrandIcon className="w-6 h-6 text-[#101820] transition-transform duration-150 group-hover:scale-110" />
              <span>TikTok</span>
            </a>
          </div>
        </div>

        {/* Framer Editorial Bento Mosaic Grid — borderless photography with integrated gradient captions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 auto-rows-[210px] sm:auto-rows-[250px]">
          {SOCIAL_POSTS.map((post, idx) => {
            const isWideFeature = idx === 0 || idx === 5;
            return (
              <button
                key={post.id}
                type="button"
                onClick={() => onSelectPost(post)}
                aria-label={`View ${post.platform} post: ${post.caption}`}
                className={`group relative overflow-hidden rounded-3xl bg-[#101820] text-left shadow-sm hover:shadow-2xl transition-shadow duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174C68] ${
                  isWideFeature ? 'col-span-2' : 'col-span-1'
                }`}
              >
                {post.isVideo ? (
                  <video
                    src={post.mediaUrl}
                    poster={post.posterUrl}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transition-none"
                  />
                ) : (
                  <ResilientImage
                    src={post.mediaUrl}
                    alt={post.alt}
                    fallbackLabel={post.handle}
                    className={`w-full h-full object-cover ${
                      post.objectPosition ?? 'object-center'
                    } transition-transform duration-500 group-hover:scale-[1.05] motion-reduce:transition-none`}
                  />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090D11]/90 via-[#090D11]/20 to-transparent"
                />

                {post.isVideo && (
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F3C928] text-[#090D11] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110"
                  >
                    <VectorPlayIcon className="w-4 h-4 translate-x-0.5" />
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[11px] font-bold text-[#F3C928] tracking-wide">
                    {post.platform}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-white line-clamp-2 leading-snug">
                    {post.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
