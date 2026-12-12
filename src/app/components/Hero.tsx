import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SlashMark } from './Mark';
import portrait from '../../../assets/portrait.jpg';

export const CV_URL = '/Abdalrhman-Ahmed-CV.pdf';

// The first screen renders instantly (no JS-driven fade), so it is never blank on slow phones.
const fadeUp = (_delay = 0) => ({});

const Hero = () => {
  const { t } = useLanguage();

  const skills = [
    { n: '01', short: t('hero.skill1'), full: t('hero.skill1.full'), desc: t('hero.skill1.desc') },
    { n: '02', short: t('hero.skill2'), full: t('hero.skill2.full'), desc: t('hero.skill2.desc') },
    { n: '03', short: t('hero.skill3'), full: t('hero.skill3.full'), desc: t('hero.skill3.desc') },
  ];

  const stats = [
    { value: 150, suffix: '+', label: t('hero.stats.projects') },
    { value: 30, suffix: '+', label: t('hero.stats.industries') },
    { text: 'ATL', label: t('hero.stats.atl') },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-24 md:pt-32 pb-10 md:pb-20">
      {/* soft light behind the portrait, no colour */}
      <div className="pointer-events-none absolute -top-40 end-[-10%] w-[620px] h-[620px] rounded-full bg-white/[0.04] blur-[120px]" />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">
        {/* Text */}
        <div>
          {/* Mobile: small portrait next to the name, so the face is on the first screen */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-6 lg:mb-8">
            <img
              src={portrait}
              alt=""
              className="lg:hidden w-[76px] h-[76px] rounded-2xl object-cover object-[50%_18%] ring-1 ring-white/10"
            />
            <div>
              <p className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-white">{t('hero.name')}</p>
              <p className="mt-1 text-[13px] md:text-sm text-white/55 leading-snug max-w-[280px] md:max-w-none">{t('hero.role')}</p>
            </div>
          </motion.div>

          <motion.h1
            {...fadeUp(0.05)}
            className="text-[40px] leading-[1.02] sm:text-6xl lg:text-[76px] lg:leading-[0.98] font-extrabold tracking-[-0.045em] text-white"
          >
            {t('hero.mainHeadline')}
          </motion.h1>

          <motion.p {...fadeUp(0.1)} className="mt-5 md:mt-6 text-base md:text-lg text-white/60 leading-relaxed max-w-xl">
            {t('hero.subHeadline')}
          </motion.p>

          {/* The three skills */}
          <motion.div {...fadeUp(0.15)} className="mt-7 md:mt-9 grid grid-cols-3 gap-2 md:gap-3 max-w-2xl">
            {skills.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4">
                <span className="block text-[10px] md:text-xs font-bold text-white/40 mb-2">{s.n}</span>
                <span className="block text-sm md:text-base font-bold text-white leading-tight">
                  <span className="md:hidden">{s.short}</span>
                  <span className="hidden md:inline">{s.full}</span>
                </span>
                <span className="block mt-1 text-[10.5px] md:text-xs text-white/45 leading-snug">{s.desc}</span>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp(0.2)} className="mt-6 md:mt-8 grid grid-cols-2 sm:flex gap-2 md:gap-3">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-7 py-3.5 rounded-xl whitespace-nowrap bg-white text-black text-sm md:text-base font-semibold hover:bg-white/85 transition-colors"
            >
              {t('hero.cta.portfolio')}
              <ArrowDownRight size={17} className="shrink-0 rtl:-scale-x-100" />
            </a>
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-7 py-3.5 rounded-xl whitespace-nowrap border border-white/15 text-white text-sm md:text-base font-semibold hover:bg-white/[0.06] transition-colors"
            >
              <Download size={16} className="shrink-0" />
              {t('hero.downloadCV')}
            </a>
          </motion.div>
        </div>

        {/* Desktop portrait */}
        <div className="hidden lg:block relative">
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden ring-1 ring-white/10">
            <img src={portrait} alt="Abdalrhman Ahmed" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <SlashMark className="absolute -bottom-6 -start-8 h-16 w-auto text-white" />
        </div>
      </div>

      {/* Stats */}
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 mt-10 md:mt-16">
        <div className="grid grid-cols-3 border-y border-white/10">
          {stats.map((s, i) => (
            <div key={i} className={`py-4 md:py-6 text-center lg:text-start lg:px-6 ${i > 0 ? 'border-s border-white/10' : ''}`}>
              <div className="text-2xl md:text-4xl font-extrabold tracking-[-0.03em] text-white" dir="ltr">
                {s.text ?? <Counter value={s.value!} suffix={s.suffix!} />}
              </div>
              <div className="mt-1 text-[10px] md:text-xs font-medium uppercase tracking-[0.12em] text-white/45">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Plain numbers: always correct on every device, no count-up that can stall.
const Counter = ({ value, suffix }: { value: number; suffix: string }) => (
  <span>
    {value}
    <span className="text-white/50">{suffix}</span>
  </span>
);

export default Hero;
