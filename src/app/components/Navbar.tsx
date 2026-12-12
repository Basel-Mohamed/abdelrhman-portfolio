import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Wordmark } from './Mark';
import { EASE, INTRO_DELAY } from './anim';

// The page is treated as a 60 second timeline at 25 fps: scrolling scrubs the playhead.
const toTimecode = (p: number) => {
  const f = Math.round(Math.min(Math.max(p, 0), 1) * 60 * 25);
  const s = Math.floor(f / 25);
  return `00:00:${String(s).padStart(2, '0')}:${String(f % 25).padStart(2, '0')}`;
};

const Navbar = () => {
  const { toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const tc = useRef<HTMLSpanElement>(null);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (tc.current) tc.current.textContent = toTimecode(v);
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [
    { name: t('nav.work'), href: '#work' },
    { name: t('nav.brands'), href: '#brands' },
    { name: t('nav.experience'), href: '#experience' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: INTRO_DELAY }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        open
          ? 'bg-[#0B0B0B] border-b border-white/[0.08]'
          : scrolled
            ? 'bg-[#0B0B0B]/85 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <a href="#home" className="text-lg md:text-xl text-white" aria-label="Abdalrhman Ahmed, home">
            <Wordmark />
          </a>
          <span ref={tc} dir="ltr" aria-hidden="true" className="hidden xl:inline text-[11px] font-medium tracking-[0.14em] text-white/35 tabular-nums">
            00:00:00:00
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative text-sm font-medium text-white/60 hover:text-white transition-colors">
              {l.name}
              <span className="absolute -bottom-1.5 inset-x-0 h-px bg-white origin-right rtl:origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 group-hover:origin-left rtl:group-hover:origin-right" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button
            onClick={toggleLanguage}
            className="hidden md:inline-flex text-sm font-medium text-white/60 hover:text-white transition-colors"
          >
            {t('nav.switch')}
          </button>
          <a
            href="#contact"
            className="px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-white text-black text-xs md:text-sm font-semibold hover:bg-white/85 transition-colors"
          >
            {t('nav.cta')}
          </a>
          <button
            className="md:hidden w-10 h-10 -me-2 flex items-center justify-center text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Scroll playhead: a thin white line under the bar */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[-1px] inset-x-0 h-px bg-white origin-left rtl:origin-right"
        style={{ scaleX: progress }}
      />

      {/* Full-screen mobile menu. No blur on the nav while open, so this fixed layer covers the whole screen. */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-[#0B0B0B] px-5 pt-4 pb-10 flex flex-col overflow-y-auto">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.04 * i }}
              className="py-4 border-b border-white/[0.08] text-2xl font-semibold tracking-tight text-white"
            >
              {l.name}
            </motion.a>
          ))}
          <button
            onClick={() => { toggleLanguage(); setOpen(false); }}
            className="mt-6 self-start text-base font-medium text-white/60"
          >
            {t('nav.switch')}
          </button>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
