import { useState } from 'react';
import {
  EPISODES,
  type ArticleItem,
  type EpisodeItem,
  type GuestPro,
  type SocialPost,
} from './data/showData';
import type { BookingFormInput } from './lib/showLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutShowSection } from './components/AboutShowSection';
import { ProsGallerySection } from './components/ProsGallerySection';
import { MeetMistySection } from './components/MeetMistySection';
import { BookingServicesSection } from './components/BookingServicesSection';
import { LatestEpisodesSection } from './components/LatestEpisodesSection';
import { TheKnowArticlesSection } from './components/TheKnowArticlesSection';
import { KeepFishingFunnySection } from './components/KeepFishingFunnySection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import {
  AllArticlesModal,
  ArticleReaderModal,
  BookingModal,
  ContactModal,
  EpisodePlayerModal,
  GuestSpotlightModal,
  MistyBioModal,
  SocialPostModal,
} from './components/Modals';

export default function App() {
  const [bookingService, setBookingService] = useState<BookingFormInput['serviceType'] | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeEpisode, setActiveEpisode] = useState<EpisodeItem | null>(null);
  const [activeGuest, setActiveGuest] = useState<GuestPro | null>(null);
  const [mistyBioOpen, setMistyBioOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [allArticlesOpen, setAllArticlesOpen] = useState(false);
  const [activeSocialPost, setActiveSocialPost] = useState<SocialPost | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'auto' });
    }
  };

  const handleWatchGuestClip = (guest: GuestPro) => {
    const matched = EPISODES.find((ep) =>
      ep.proName.toLowerCase().includes(guest.name.toLowerCase())
    );
    setActiveGuest(null);
    if (matched) {
      setActiveEpisode(matched);
    } else {
      setActiveEpisode({
        id: `clip-${guest.id}`,
        title: guest.episodeTitle,
        proName: guest.name,
        seasonInfo: 'Featured Episode',
        duration: '22:10',
        category: 'Bass Boat',
        thumbnail: guest.image,
        thumbnailAlt: guest.imageAlt,
        summary: guest.tagline,
        water: guest.waterLocation,
        videoUrl: guest.videoClipUrl,
        youtubeUrl: 'https://www.youtube.com/@mistywisemanfishing',
        featuredTips: [guest.highlightTip],
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101820]">
      <Header
        onBookClick={() => setBookingService('Emcee')}
        onContactClick={() => setContactOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onWatchShow={() => scrollToSection('episodes')}
          onBookMisty={() => setBookingService('Emcee')}
        />

        <AboutShowSection />

        <ProsGallerySection
          onSelectGuest={(guest) => setActiveGuest(guest)}
          onSeeAllEpisodes={() => scrollToSection('episodes')}
        />

        <MeetMistySection onGetToKnowMisty={() => setMistyBioOpen(true)} />

        <BookingServicesSection onBookService={(svc) => setBookingService(svc)} />

        <LatestEpisodesSection onSelectEpisode={(ep) => setActiveEpisode(ep)} />

        <TheKnowArticlesSection
          onReadArticle={(article) => setActiveArticle(article)}
          onReadAllArticles={() => setAllArticlesOpen(true)}
        />

        <KeepFishingFunnySection onSelectPost={(post) => setActiveSocialPost(post)} />

        <FinalCtaSection
          onBookMisty={() => setBookingService('Emcee')}
          onGetInTouch={() => setContactOpen(true)}
        />
      </main>

      <Footer
        onBookMisty={() => setBookingService('Emcee')}
        onContactClick={() => setContactOpen(true)}
      />

      {bookingService && (
        <BookingModal
          initialService={bookingService}
          onClose={() => setBookingService(null)}
        />
      )}

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}

      {activeEpisode && (
        <EpisodePlayerModal
          episode={activeEpisode}
          onClose={() => setActiveEpisode(null)}
        />
      )}

      {activeGuest && (
        <GuestSpotlightModal
          guest={activeGuest}
          onClose={() => setActiveGuest(null)}
          onWatchClip={handleWatchGuestClip}
        />
      )}

      {mistyBioOpen && (
        <MistyBioModal
          onClose={() => setMistyBioOpen(false)}
          onBookMisty={() => setBookingService('Public Speaking')}
        />
      )}

      {activeArticle && (
        <ArticleReaderModal
          article={activeArticle}
          onClose={() => setActiveArticle(null)}
        />
      )}

      {allArticlesOpen && (
        <AllArticlesModal
          onClose={() => setAllArticlesOpen(false)}
          onSelectArticle={(article) => {
            setAllArticlesOpen(false);
            setActiveArticle(article);
          }}
        />
      )}

      {activeSocialPost && (
        <SocialPostModal
          post={activeSocialPost}
          onClose={() => setActiveSocialPost(null)}
        />
      )}
    </div>
  );
}
