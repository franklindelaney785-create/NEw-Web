import type { SVGProps } from 'react';

export function VectorAnglerProIcon({ className = 'w-7 h-7', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M16 3l3.6 7.3 8 1.2-5.8 5.6 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.8-5.6 8-1.2L16 3z"
        fill="#F3C928"
      />
      <path
        d="M16 6.2l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8L16 6.2z"
        fill="#174C68"
        fillOpacity="0.22"
      />
      <circle cx="16" cy="15.5" r="3.2" fill="#174C68" />
    </svg>
  );
}

export function VectorKnowledgeIcon({ className = 'w-7 h-7', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M4 7.5C4 5.8 5.4 4.5 7 4.5h6.5c1.4 0 2.5 1.1 2.5 2.5v19.5c-1-.9-2.2-1.3-3.5-1.3H7c-1.6 0-3-1.3-3-3V7.5z"
        fill="#174C68"
      />
      <path
        d="M28 7.5c0-1.7-1.4-3-3-3h-6.5C17.1 4.5 16 5.6 16 7v19.5c1-.9 2.2-1.3 3.5-1.3H25c1.6 0 3-1.3 3-3V7.5z"
        fill="#4D9FC1"
      />
      <path
        d="M19.5 11.5h5M19.5 16h4.2M7.5 11.5h5M7.5 16h4.2"
        stroke="#F3C928"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VectorLaughsIcon({ className = 'w-7 h-7', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="16" cy="16" r="13" fill="#F3C928" />
      <path
        d="M10.2 13.3c.6-1 1.8-1 2.4 0M19.4 13.3c.6-1 1.8-1 2.4 0"
        stroke="#101820"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9.5 17.8c0 3.7 2.9 6.7 6.5 6.7s6.5-3 6.5-6.7H9.5z"
        fill="#101820"
      />
      <path
        d="M12.2 21.3c1 .9 2.3 1.4 3.8 1.4s2.8-.5 3.8-1.4c-1-.7-2.4-1.1-3.8-1.1s-2.8.4-3.8 1.1z"
        fill="#4D9FC1"
      />
    </svg>
  );
}

export function VectorPlayIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M7.5 5.25c0-.94 1.03-1.52 1.84-1.03l10.5 6.75a1.2 1.2 0 010 2.06l-10.5 6.75c-.81.49-1.84-.09-1.84-1.03V5.25z" />
    </svg>
  );
}

export function VectorCalendarIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M7 2a1 1 0 011 1v1h8V3a1 1 0 112 0v1h1.5A2.5 2.5 0 0122 6.5v13a2.5 2.5 0 01-2.5 2.5h-15A2.5 2.5 0 012 19.5v-13A2.5 2.5 0 014.5 4H6V3a1 1 0 011-1zm13 8H4v9.5a.5.5 0 00.5.5h15a.5.5 0 00.5-.5V10z" />
      <rect x="6.5" y="12.5" width="3" height="3" rx="0.8" />
      <rect x="11" y="12.5" width="3" height="3" rx="0.8" />
    </svg>
  );
}

export function VectorMicIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5.5 10.5a1 1 0 011 1 5.5 5.5 0 0011 0 1 1 0 112 0 7.5 7.5 0 01-6.5 7.43V21h3a1 1 0 110 2H8a1 1 0 110-2h3v-2.07A7.5 7.5 0 014.5 11.5a1 1 0 011-1z" />
    </svg>
  );
}

export function VectorFishIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M21.8 11.4C19.6 8.3 15.8 6.5 11.8 6.5c-2.6 0-5 .9-6.9 2.5L2.2 6.6A.7.7 0 001 7.1v9.8a.7.7 0 001.2.5l2.7-2.4c1.9 1.6 4.3 2.5 6.9 2.5 4 0 7.8-1.8 10-4.9a1 1 0 000-1.2zM16.5 12a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z" />
    </svg>
  );
}

export function VectorStageIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <circle cx="12" cy="5.5" r="3" />
      <path d="M6.5 13.5c0-2.5 2.5-4 5.5-4s5.5 1.5 5.5 4v1.5h-11v-1.5z" />
      <path d="M4 17h16l-1.5 5h-13L4 17z" fillOpacity="0.85" />
    </svg>
  );
}

export function VectorWavesIcon({ className = 'w-4 h-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M2 10.5c2 0 3-1.5 5-1.5s3 1.5 5 1.5 3-1.5 5-1.5 3 1.5 5 1.5v2.5c-2 0-3-1.5-5-1.5s-3 1.5-5 1.5-3-1.5-5-1.5-3 1.5-5 1.5v-2.5zm0 5.5c2 0 3-1.5 5-1.5s3 1.5 5 1.5 3-1.5 5-1.5 3 1.5 5 1.5v2.5c-2 0-3-1.5-5-1.5s-3 1.5-5 1.5-3-1.5-5-1.5-3 1.5-5 1.5V16z" />
    </svg>
  );
}

export function VectorYouTubeBrandIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="2" y="4.5" width="20" height="15" rx="4.2" fill="#FF0000" />
      <path d="M10 9l6 3-6 3V9z" fill="#FFFFFF" />
    </svg>
  );
}

export function VectorInstagramBrandIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="igGrad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="45%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="url(#igGrad)" />
      <circle cx="12" cy="12" r="4.2" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="17.3" cy="6.8" r="1.3" fill="#FFFFFF" />
    </svg>
  );
}

export function VectorTikTokBrandIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M16.6 3c.5 2.4 2.1 4.1 4.4 4.5v3.2c-1.7 0-3.2-.6-4.4-1.5v6.2a5.8 5.8 0 11-5-5.7v3.3a2.6 2.6 0 101.8 2.5V3h3.2z"
        fill="#25F4EE"
        transform="translate(-0.7, -0.4)"
      />
      <path
        d="M16.6 3c.5 2.4 2.1 4.1 4.4 4.5v3.2c-1.7 0-3.2-.6-4.4-1.5v6.2a5.8 5.8 0 11-5-5.7v3.3a2.6 2.6 0 101.8 2.5V3h3.2z"
        fill="#FE2C55"
        transform="translate(0.7, 0.4)"
      />
      <path
        d="M16.6 3c.5 2.4 2.1 4.1 4.4 4.5v3.2c-1.7 0-3.2-.6-4.4-1.5v6.2a5.8 5.8 0 11-5-5.7v3.3a2.6 2.6 0 101.8 2.5V3h3.2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function VectorYouTubeSolidIcon({ className = 'w-5 h-5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M21.6 7.2a2.7 2.7 0 00-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 00-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 001.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 001.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
    </svg>
  );
}
