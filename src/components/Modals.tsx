import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  X,
  Check,
  Play,
  Youtube,
  Instagram,
  Music2,
  Search,
  MapPin,
  Mic,
  Award,
  Calendar,
} from 'lucide-react';
import {
  ARTICLES,
  SHOW_ASSETS,
  SOCIAL_LINKS,
  type ArticleItem,
  type ArticleTopic,
  type EpisodeItem,
  type GuestPro,
  type SocialPost,
} from '../data/showData';
import {
  filterArticles,
  validateBookingForm,
  validateContactForm,
  type BookingFormInput,
  type ContactFormInput,
} from '../lib/showLogic';
import { ResilientImage } from './ResilientImage';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  maxWidthClass?: string;
  children: ReactNode;
}

function ModalShell({
  title,
  onClose,
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalShellProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#090D11]/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidthClass} bg-white text-[#101820] border border-[#101820]/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto`}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-[#101820]/10 px-6 py-4 sm:px-7 flex items-center justify-between gap-4">
          <h3 className="font-display font-bold text-xl text-[#101820] pr-4">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="w-9 h-9 rounded-full border border-[#101820]/15 hover:border-[#101820] hover:bg-[#EAF3F6] flex items-center justify-center text-[#101820]/75 hover:text-[#101820] transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

interface BookingModalProps {
  initialService: BookingFormInput['serviceType'];
  onClose: () => void;
}

export function BookingModal({ initialService, onClose }: BookingModalProps) {
  const [form, setForm] = useState<BookingFormInput>({
    name: '',
    email: '',
    organization: '',
    serviceType: initialService,
    eventDate: '',
    location: '',
    details: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateBookingForm(form);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <ModalShell title="Book Misty Wiseman" onClose={onClose} maxWidthClass="max-w-xl">
      {submitted ? (
        <div className="py-4 space-y-5">
          <div className="w-12 h-12 rounded-xl bg-[#F3C928]/25 text-[#101820] flex items-center justify-center border border-[#F3C928]">
            <Check className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h4 className="font-display font-bold text-2xl text-[#101820]">
              Booking Request Received
            </h4>
            <p className="mt-2 text-sm sm:text-base text-[#101820]/75 leading-relaxed">
              Thanks, {form.name}. Misty&apos;s booking team has received your {form.serviceType.toLowerCase()} inquiry for {form.location} and will reply to {form.email} within 1–2 business days.
            </p>
          </div>
          <div className="bg-[#F7F8F5] border border-[#101820]/10 rounded-xl p-4 text-sm space-y-1.5 text-[#101820]">
            <p><span className="font-semibold">Service:</span> {form.serviceType}</p>
            {form.organization && (
              <p><span className="font-semibold">Organization:</span> {form.organization}</p>
            )}
            <p><span className="font-semibold">Location:</span> {form.location}</p>
            {form.eventDate && (
              <p><span className="font-semibold">Target Date:</span> {form.eventDate}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#101820] hover:bg-[#174C68] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors duration-150 cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-[#101820]/75">
            Tell us about your tournament, expo, banquet, or speaking event.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-name" className="block text-xs font-semibold text-[#101820] mb-1.5">
                Full Name *
              </label>
              <input
                id="booking-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-700" role="alert">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="booking-email" className="block text-xs font-semibold text-[#101820] mb-1.5">
                Email Address *
              </label>
              <input
                id="booking-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@organization.com"
                className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700" role="alert">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-service" className="block text-xs font-semibold text-[#101820] mb-1.5">
                Event Format
              </label>
              <select
                id="booking-service"
                value={form.serviceType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    serviceType: e.target.value as BookingFormInput['serviceType'],
                  })
                }
                className="w-full h-11 px-3 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
              >
                <option value="Emcee">Emcee</option>
                <option value="Fishing Seminars">Fishing Seminars</option>
                <option value="Public Speaking">Public Speaking</option>
                <option value="Show Appearance">Show Appearance</option>
              </select>
            </div>

            <div>
              <label htmlFor="booking-date" className="block text-xs font-semibold text-[#101820] mb-1.5">
                Target Event Date
              </label>
              <input
                id="booking-date"
                type="date"
                value={form.eventDate}
                onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="booking-org" className="block text-xs font-semibold text-[#101820] mb-1.5">
                Organization / Event Name
              </label>
              <input
                id="booking-org"
                type="text"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                placeholder="Bass Trail / Boat Show / Club"
                className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
              />
            </div>

            <div>
              <label htmlFor="booking-location" className="block text-xs font-semibold text-[#101820] mb-1.5">
                City &amp; State / Venue *
              </label>
              <input
                id="booking-location"
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Hot Springs, AR"
                className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
              />
              {errors.location && (
                <p className="mt-1 text-xs text-red-700" role="alert">{errors.location}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="booking-details" className="block text-xs font-semibold text-[#101820] mb-1.5">
              Event Details *
            </label>
            <textarea
              id="booking-details"
              rows={4}
              value={form.details}
              onChange={(e) => setForm({ ...form, details: e.target.value })}
              placeholder="Share expected audience size, schedule, or special requests..."
              className="w-full p-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
            />
            {errors.details && (
              <p className="mt-1 text-xs text-red-700" role="alert">{errors.details}</p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-[#101820]/70 hover:text-[#101820] rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#F3C928] hover:bg-[#e5ba18] text-[#101820] font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors duration-150 cursor-pointer"
            >
              Send Booking Inquiry
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

interface ContactModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ContactModalProps) {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: 'General Question',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateContactForm(form);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <ModalShell title="Get in Touch" onClose={onClose} maxWidthClass="max-w-lg">
      {submitted ? (
        <div className="py-4 space-y-5">
          <div className="w-12 h-12 rounded-xl bg-[#F3C928]/25 text-[#101820] flex items-center justify-center border border-[#F3C928]">
            <Check className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h4 className="font-display font-bold text-2xl text-[#101820]">
              Message Sent
            </h4>
            <p className="mt-2 text-sm sm:text-base text-[#101820]/75 leading-relaxed">
              Thanks for reaching out, {form.name}! We&apos;ve logged your note under &ldquo;{form.subject}&rdquo; and will follow up at {form.email}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#101820] hover:bg-[#174C68] text-white font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors duration-150 cursor-pointer"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-[#101820]/75">
            Pitch a show guest, inquire about brand partnerships, or swap your best fish story.
          </p>

          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-[#101820] mb-1.5">
              Your Name *
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full name"
              className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-700" role="alert">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-[#101820] mb-1.5">
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full h-11 px-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700" role="alert">{errors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#101820] mb-1.5">
              Topic
            </label>
            <select
              id="contact-subject"
              value={form.subject}
              onChange={(e) =>
                setForm({
                  ...form,
                  subject: e.target.value as ContactFormInput['subject'],
                })
              }
              className="w-full h-11 px-3 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
            >
              <option value="General Question">General Question</option>
              <option value="Be a Guest on the Show">Be a Guest on the Show</option>
              <option value="Sponsor / Partner">Sponsor / Partner</option>
              <option value="Fish Story">Fish Story</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-[#101820] mb-1.5">
              Message *
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell us what's on your mind..."
              className="w-full p-3.5 border border-[#101820]/15 rounded-xl text-sm text-[#101820] bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68] focus:ring-2 focus:ring-[#4D9FC1]/25"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-700" role="alert">{errors.message}</p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-[#101820]/70 hover:text-[#101820] rounded-xl cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#101820] hover:bg-[#174C68] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-150 cursor-pointer"
            >
              Send Message
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

interface EpisodePlayerModalProps {
  episode: EpisodeItem;
  onClose: () => void;
}

export function EpisodePlayerModal({ episode, onClose }: EpisodePlayerModalProps) {
  return (
    <ModalShell title={episode.title} onClose={onClose} maxWidthClass="max-w-3xl">
      <div className="space-y-6">
        <div className="aspect-video w-full bg-[#090D11] rounded-2xl overflow-hidden border border-[#101820]/10 shadow-md">
          {episode.videoUrl ? (
            <video
              src={episode.videoUrl}
              poster={episode.thumbnail}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-[#090D11]"
            />
          ) : (
            <ResilientImage
              src={episode.thumbnail}
              alt={episode.thumbnailAlt}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#174C68]">
          <span>{episode.seasonInfo}</span>
          <span aria-hidden="true">·</span>
          <span>{episode.duration}</span>
          <span aria-hidden="true">·</span>
          <span>{episode.water}</span>
        </div>

        <p className="text-base leading-relaxed text-[#101820]/80">{episode.summary}</p>

        <div className="bg-[#F7F8F5] border border-[#101820]/10 rounded-xl p-5">
          <h4 className="font-display font-semibold text-sm text-[#101820] mb-3">
            Pro Tips from This Episode
          </h4>
          <ul className="space-y-2 text-sm text-[#101820]/80">
            {episode.featuredTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#174C68] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#101820]/10">
          <a
            href={episode.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F3C928] hover:bg-[#e5ba18] text-[#101820] font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors duration-150"
          >
            <Youtube className="w-4 h-4" aria-hidden="true" />
            Watch Full Channel on YouTube
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-[#101820]/70 hover:text-[#101820] rounded-xl cursor-pointer"
          >
            Close Player
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface GuestSpotlightModalProps {
  guest: GuestPro;
  onClose: () => void;
  onWatchClip: (guest: GuestPro) => void;
}

export function GuestSpotlightModal({
  guest,
  onClose,
  onWatchClip,
}: GuestSpotlightModalProps) {
  return (
    <ModalShell title={guest.name} onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
        <div className="sm:col-span-5 aspect-[3/4] rounded-2xl overflow-hidden border border-[#101820]/10 bg-[#EAF3F6]">
          <ResilientImage
            src={guest.image}
            alt={guest.imageAlt}
            className={`w-full h-full object-cover ${guest.objectPosition ?? 'object-top'}`}
          />
        </div>
        <div className="sm:col-span-7 space-y-4">
          <p className="text-sm font-semibold text-[#174C68] flex items-center gap-1.5">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            {guest.waterLocation}
          </p>
          <h4 className="font-display font-bold text-xl text-[#101820] leading-snug">
            {guest.episodeTitle}
          </h4>
          <p className="text-sm text-[#101820]/80 leading-relaxed">{guest.tagline}</p>

          <div className="bg-[#F7F8F5] border border-[#101820]/10 rounded-xl p-4 space-y-3 text-sm">
            <div>
              <p className="font-semibold text-[#101820]">Pro Takeaway</p>
              <p className="mt-1 text-[#101820]/75">{guest.highlightTip}</p>
            </div>
            <div className="pt-3 border-t border-[#101820]/10">
              <p className="font-semibold text-[#101820]">Boat Laughs</p>
              <p className="mt-1 text-[#101820]/75">{guest.funnyMoment}</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onWatchClip(guest)}
              className="inline-flex items-center gap-2 bg-[#F3C928] hover:bg-[#e5ba18] text-[#101820] font-bold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors duration-150 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              Watch Episode Clip
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-[#101820]/70 hover:text-[#101820] rounded-xl cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

interface MistyBioModalProps {
  onClose: () => void;
  onBookMisty: () => void;
}

export function MistyBioModal({ onClose, onBookMisty }: MistyBioModalProps) {
  return (
    <ModalShell title="Misty Wiseman — The Big Bass Queen" onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-5 aspect-[4/5] rounded-2xl overflow-hidden border border-[#101820]/10 bg-[#EAF3F6]">
            <ResilientImage
              src={SHOW_ASSETS.photoShawGrigsby}
              alt="Misty Wiseman holding a trophy largemouth bass"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="sm:col-span-7 space-y-4">
            <h4 className="font-display font-bold text-2xl text-[#101820]">
              Pro Angler. Comedian. Stage Host.
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-[#101820]/80">
              Proudly calling Arkansas home, Misty Wiseman built her reputation on the water before realizing the best stories in bass fishing happen between casts. With sharp timing, zero ego, and deep respect for the sport, she bridges tournament pros and everyday anglers.
            </p>
            <div className="space-y-2.5 text-sm text-[#101820]/80">
              <p className="flex items-center gap-2">
                <Mic className="w-4 h-4 text-[#174C68]" aria-hidden="true" />
                <span>Emcee for regional tournaments, expos &amp; charity banquets</span>
              </p>
              <p className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#174C68]" aria-hidden="true" />
                <span>Practical seminars for clubs, boat shows &amp; youth anglers</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#101820]/10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookMisty();
            }}
            className="inline-flex items-center gap-2 bg-[#F3C928] hover:bg-[#e5ba18] text-[#101820] font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors duration-150 cursor-pointer"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            Book Misty for Your Event
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-[#101820]/70 hover:text-[#101820] rounded-xl cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface ArticleReaderModalProps {
  article: ArticleItem;
  onClose: () => void;
}

export function ArticleReaderModal({ article, onClose }: ArticleReaderModalProps) {
  return (
    <ModalShell title={article.title} onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="space-y-6">
        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#101820]/10 bg-[#EAF3F6]">
          <ResilientImage
            src={article.image}
            alt={article.imageAlt}
            className={`w-full h-full object-cover ${article.objectPosition ?? 'object-center'}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#174C68]">
          <span>{article.topic}</span>
          <span aria-hidden="true">·</span>
          <span>By Misty Wiseman</span>
          <span aria-hidden="true">·</span>
          <span>{article.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <div className="space-y-4 text-base leading-relaxed text-[#101820]/85">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="bg-[#F7F8F5] border border-[#101820]/10 rounded-xl p-5">
          <h4 className="font-display font-semibold text-sm text-[#101820] mb-3">
            Key Takeaways from the Water
          </h4>
          <ul className="space-y-2 text-sm text-[#101820]/80">
            {article.takeaways.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#174C68] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}

interface AllArticlesModalProps {
  onClose: () => void;
  onSelectArticle: (article: ArticleItem) => void;
}

const TOPICS: ArticleTopic[] = ['All', 'Pro Insights', 'Techniques', 'Women in Bass'];

export function AllArticlesModal({ onClose, onSelectArticle }: AllArticlesModalProps) {
  const [topic, setTopic] = useState<ArticleTopic>('All');
  const [query, setQuery] = useState('');
  const filtered = filterArticles(ARTICLES, topic, query);

  return (
    <ModalShell title="The kNOw — All Fishing Articles" onClose={onClose} maxWidthClass="max-w-3xl">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAF3F6] rounded-xl">
            {TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 cursor-pointer ${
                  topic === t
                    ? 'bg-[#101820] text-white'
                    : 'text-[#101820]/75 hover:text-[#101820]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="w-4 h-4 text-[#101820]/45 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="w-full h-10 pl-9 pr-3 border border-[#101820]/15 rounded-xl text-sm bg-[#F7F8F5] focus:bg-white focus:outline-none focus:border-[#174C68]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-10 text-center border border-[#101820]/10 rounded-xl bg-[#F7F8F5]">
            <p className="text-sm text-[#101820]/70">No articles matched your filter.</p>
          </div>
        ) : (
          <div className="divide-y divide-[#101820]/10 border border-[#101820]/10 rounded-2xl overflow-hidden bg-white">
            {filtered.map((article) => (
              <div
                key={article.id}
                className="p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between hover:bg-[#F7F8F5] transition-colors duration-150"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#174C68]">
                    <span>{article.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-[#101820]">
                    {article.title}
                  </h4>
                  <p className="text-sm text-[#101820]/75 max-w-xl">{article.preview}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="shrink-0 bg-[#101820] hover:bg-[#174C68] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  Read Article
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </ModalShell>
  );
}

interface SocialPostModalProps {
  post: SocialPost;
  onClose: () => void;
}

export function SocialPostModal({ post, onClose }: SocialPostModalProps) {
  const link =
    post.platform === 'YouTube'
      ? SOCIAL_LINKS.youtube
      : post.platform === 'TikTok'
      ? SOCIAL_LINKS.tiktok
      : SOCIAL_LINKS.instagram;

  return (
    <ModalShell title={`${post.platform} · ${post.handle}`} onClose={onClose} maxWidthClass="max-w-lg">
      <div className="space-y-5">
        <div className="aspect-square w-full bg-[#090D11] rounded-2xl overflow-hidden border border-[#101820]/10">
          {post.isVideo ? (
            <video
              src={post.mediaUrl}
              poster={post.posterUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-[#090D11]"
            />
          ) : (
            <ResilientImage
              src={post.mediaUrl}
              alt={post.alt}
              className={`w-full h-full object-cover ${post.objectPosition ?? 'object-center'}`}
            />
          )}
        </div>
        <p className="text-sm sm:text-base text-[#101820]/80 leading-relaxed">{post.caption}</p>
        <div className="flex items-center justify-between pt-2 border-t border-[#101820]/10">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#F3C928] hover:bg-[#e5ba18] text-[#101820] font-bold text-sm px-5 py-3 rounded-xl shadow-sm transition-colors duration-150"
          >
            {post.platform === 'YouTube' ? (
              <Youtube className="w-4 h-4" aria-hidden="true" />
            ) : post.platform === 'TikTok' ? (
              <Music2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Instagram className="w-4 h-4" aria-hidden="true" />
            )}
            Follow {post.handle}
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-[#101820]/70 hover:text-[#101820] rounded-xl cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}
