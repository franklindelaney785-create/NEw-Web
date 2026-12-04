import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOW_ASSETS } from '../data/showData';
import { VectorCalendarIcon } from './ShowIcons';

interface HeaderProps {
  onBookClick: () => void;
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About the Show', href: '#about' },
  { label: 'Episodes', href: '#episodes' },
  { label: 'The kNOw', href: '#the-know' },
  { label: 'Meet Misty', href: '#meet-misty' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onBookClick, onContactClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#101820]/92 backdrop-blur-xl border-b border-white/15 shadow-lg shadow-black/15'
          : 'bg-[#090D11]/35 backdrop-blur-md border-b border-white/15'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F3C928] rounded-md"
        >
          <img
            src={SHOW_ASSETS.logo}
            alt="The PRO and the kNOw Show official logo"
            className="w-11 h-11 md:w-12 md:h-12 rounded-full object-cover border-2 border-[#F3C928] bg-white shrink-0 shadow-md"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-bold text-base md:text-lg tracking-tight text-white whitespace-nowrap shrink-0">
            The PRO and the kNOw Show
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href === '#contact') {
                  e.preventDefault();
                  onContactClick();
                }
              }}
              className="text-sm font-medium text-white/90 hover:text-[#F3C928] transition-colors duration-150 whitespace-nowrap shrink-0 py-1.5 border-b-2 border-transparent hover:border-[#F3C928]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-6 py-2.5 rounded-xl shadow-md shadow-black/20 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <VectorCalendarIcon className="w-4 h-4" />
            Book Misty
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-white hover:text-[#F3C928] transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-[#101820]/98 backdrop-blur-2xl border-t border-white/15 px-5 py-5 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setMobileOpen(false);
                if (link.href === '#contact') {
                  e.preventDefault();
                  onContactClick();
                }
              }}
              className="block py-3 text-base font-medium text-white/90 hover:text-[#F3C928] border-b border-white/10"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#F3C928] hover:bg-[#ffe055] text-[#090D11] font-bold text-sm px-5 py-3.5 rounded-xl transition-colors duration-150 cursor-pointer"
            >
              <VectorCalendarIcon className="w-4 h-4" />
              Book Misty
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
