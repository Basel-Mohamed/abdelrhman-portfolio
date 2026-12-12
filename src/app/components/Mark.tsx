import React from 'react';

// The "//" signature: two parallel cuts. Used in the wordmark, eyebrows and dividers.
export const SlashMark = ({ className = '', color = 'currentColor' }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
    <path d="M9 0h5L7 20H2z M20 0h5l-7 20h-5z" fill={color} />
  </svg>
);

export const Wordmark = ({ className = '' }: { className?: string }) => (
  <span dir="ltr" className={`inline-flex items-center gap-[2px] font-extrabold tracking-[-0.04em] ${className}`}>
    abdalrhman
    <SlashMark className="h-[0.62em] w-auto translate-y-[0.02em]" />
  </span>
);

// Small uppercase label with the mark in front, used above every section title.
export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="flex items-center gap-2 text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-white/50 mb-3">
    <SlashMark className="h-2.5 w-auto text-white" />
    {children}
  </p>
);
