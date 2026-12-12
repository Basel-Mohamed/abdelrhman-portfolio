import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Wordmark } from './Mark';

const Navbar = () => {
  const { toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        open
          ? 'bg-[#0B0B0B] border-b border-white/[0.08]'
          : scrolled
            ? 'bg-[#0B0B0B]/85 backdrop-blur-xl border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <a href="#home" className="text-lg md:text-xl text-white" aria-label="Abdalrhman Ahmed, home">
          <Wordmark />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-white/60 hover:text-white transition-colors">
              {l.name}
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

      {/* Full-screen mobile menu. No blur on the nav while open, so this fixed layer covers the whole screen. */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-[#0B0B0B] px-5 pt-4 pb-10 flex flex-col overflow-y-auto">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-4 border-b border-white/[0.08] text-2xl font-semibold tracking-tight text-white"
            >
              {l.name}
            </a>
          ))}
          <button
            onClick={() => { toggleLanguage(); setOpen(false); }}
            className="mt-6 self-start text-base font-medium text-white/60"
          >
            {t('nav.switch')}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
