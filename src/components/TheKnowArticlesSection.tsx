import { ARTICLES, type ArticleItem } from '../data/showData';
import { ResilientImage } from './ResilientImage';
import { VectorKnowledgeIcon } from './ShowIcons';

interface TheKnowArticlesSectionProps {
  onReadArticle: (article: ArticleItem) => void;
  onReadAllArticles: () => void;
}

export function TheKnowArticlesSection({
  onReadArticle,
  onReadAllArticles,
}: TheKnowArticlesSectionProps) {
  const [leadArticle, secondArticle, thirdArticle] = ARTICLES;

  return (
    <section id="the-know" className="bg-[#F7F8F5] border-b border-[#101820]/10 py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] tracking-[-0.025em] text-[#101820]">
              The kNOw: Stories, Tips, and Pros of the Fishing Industry
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#101820]/80">
              Misty&apos;s corner of the website for everything happening in fishing. Get to know the pros beyond the show, pick up tips you can use on your next trip, and stay up to date on the gear, products, and people shaping the sport.
            </p>
          </div>
          <button
            type="button"
            onClick={onReadAllArticles}
            className="inline-flex items-center justify-center gap-2.5 bg-[#101820] hover:bg-[#174C68] text-white font-bold text-sm px-7 py-4 rounded-2xl shadow-lg shadow-black/10 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <VectorKnowledgeIcon className="w-5 h-5" />
            Read All Articles
          </button>
        </div>

        {/* Borderless Framer Magazine Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {leadArticle && (
            <article className="lg:col-span-7 group bg-white rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-[#174C68]/10 transition-shadow duration-300">
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#101820]">
                  <ResilientImage
                    src={leadArticle.image}
                    alt={leadArticle.imageAlt}
                    fallbackLabel={leadArticle.title}
                    className={`w-full h-full object-cover ${
                      leadArticle.objectPosition ?? 'object-top'
                    } transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none`}
                  />
                </div>
                <div className="p-7 sm:p-9">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#174C68]">
                    <span>{leadArticle.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-[#101820] leading-tight">
                    {leadArticle.title}
                  </h3>
                  <p className="mt-3.5 text-base leading-[1.7] text-[#101820]/75 max-w-xl">
                    {leadArticle.preview}
                  </p>
                </div>
              </div>
              <div className="px-7 sm:px-9 pb-8">
                <button
                  type="button"
                  onClick={() => onReadArticle(leadArticle)}
                  className="inline-flex items-center gap-2 font-display font-bold text-sm text-[#101820] hover:text-[#174C68] border-b-2 border-[#F3C928] pb-1 transition-colors duration-150 cursor-pointer"
                >
                  Read More
                </button>
              </div>
            </article>
          )}

          <div className="lg:col-span-5 flex flex-col gap-7">
            {[secondArticle, thirdArticle].filter(Boolean).map((article) => (
              <article
                key={article.id}
                className="group flex-1 bg-white rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-[#174C68]/10 transition-shadow duration-300"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto w-full h-full overflow-hidden bg-[#101820]">
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt}
                      fallbackLabel={article.title}
                      className={`w-full h-full object-cover ${
                        article.objectPosition ?? 'object-center'
                      } transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none`}
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#174C68]">
                        <span>{article.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-2.5 font-display font-bold text-xl text-[#101820] leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#101820]/75">
                        {article.preview}
                      </p>
                    </div>
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onReadArticle(article)}
                        className="inline-flex items-center gap-2 font-display font-bold text-xs sm:text-sm text-[#101820] hover:text-[#174C68] border-b-2 border-[#F3C928] pb-0.5 transition-colors duration-150 cursor-pointer"
                      >
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
