import React from 'react';
import { motion } from 'motion/react';
import { SlashDraw, EASE } from './anim';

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
// The mark slices in first, then the label rises out of a mask.
export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <motion.p
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    className="flex items-center gap-2 text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-white/50 mb-3"
  >
    <SlashDraw className="h-2.5 w-auto text-white" />
    <span className="overflow-hidden inline-block">
      <motion.span
        className="inline-block"
        variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.25 } } }}
      >
        {children}
      </motion.span>
    </span>
  </motion.p>
);
