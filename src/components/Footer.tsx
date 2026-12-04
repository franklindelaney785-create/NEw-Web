import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { SHOW_ASSETS, SOCIAL_LINKS } from '../data/showData';
import { validateNewsletterEmail } from '../lib/showLogic';
import {
  VectorInstagramBrandIcon,
  VectorTikTokBrandIcon,
  VectorYouTubeBrandIcon,
} from './ShowIcons';

interface FooterProps {
  onBookMisty: () => void;
  onContactClick: () => void;
}

export function Footer({ onBookMisty, onContactClick }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const result = validateNewsletterEmail(email);
    if (!result.valid) {
      setError(result.errors.email);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#101820] text-white border-t border-white/15">
      <div className="border-b border-white/15">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={SHOW_ASSETS.logo}
              alt="The PRO and the kNOw Show logo"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#F3C928] bg-white shrink-0 shadow-lg"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="font-display font-bold text-xl text-white">
                The PRO and the kNOw Show
              </p>
              <p className="mt-1 text-sm text-[#EAF3F6]/80">
                A comedy fishing show hosted by Misty Wiseman. Keep fishing funny.
              </p>
            </div>
          </div>

          {/* Frameless social brand vector icons — zero box/border clutter */}
          <div className="flex items-center gap-5">
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:scale-110 transition-transform duration-150"
            >
              <VectorYouTubeBrandIcon className="w-7 h-7" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:scale-110 transition-transform duration-150"
            >
              <VectorInstagramBrandIcon className="w-7 h-7" />
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-white hover:scale-110 transition-transform duration-150"
            >
              <VectorTikTokBrandIcon className="w-7 h-7" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 px-5 sm:px-8 py-12 lg:border-r border-white/15 border-b lg:border-b-0">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold text-[#4D9FC1] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#home" className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors">
                    About the Show
                  </a>
                </li>
                <li>
                  <a href="#episodes" className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors">
                    Episodes
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#4D9FC1] mb-4">
                Show &amp; Bookings
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#the-know" className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors">
                    The kNOw (Articles)
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onBookMisty}
                    className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors cursor-pointer text-left"
                  >
                    Book Misty
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors cursor-pointer text-left"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#4D9FC1] mb-4">
                Social Channels
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={SOCIAL_LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#EAF3F6]/90 hover:text-[#F3C928] transition-colors"
                  >
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 px-5 sm:px-8 py-12 flex flex-col justify-center">
          <h3 className="font-display font-bold text-base text-white">
            Join the Boat List
          </h3>
          <p className="mt-1.5 text-sm text-[#EAF3F6]/75">
            New episode alerts, pro tips, and Misty&apos;s event dates.
          </p>

          {subscribed ? (
            <div className="mt-4 flex items-center gap-2.5 bg-white/10 border border-[#F3C928]/60 px-4 py-3 rounded-xl text-sm text-white">
              <Check className="w-4 h-4 text-[#F3C928] shrink-0" aria-hidden="true" />
              <span>You&apos;re subscribed! Keep fishing funny.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} noValidate className="mt-4">
              <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Your email address"
                  className="flex-1 h-12 px-4 bg-[#090D11]/60 border border-white/25 rounded-xl text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#F3C928]"
                />
                <button
                  type="submit"
                  className="h-12 px-6 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm rounded-xl transition-colors duration-150 cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </div>
              {error && (
                <p className="mt-2 text-xs text-[#F3C928]" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/15 bg-[#090D11]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF3F6]/70">
          <p>© 2026 The PRO and the kNOw Show. All rights reserved.</p>
          <p>@mistywisemanfishing</p>
        </div>
      </div>
    </footer>
  );
}
