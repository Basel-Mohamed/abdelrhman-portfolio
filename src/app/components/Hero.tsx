import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EASE, CUT, INTRO_DELAY, SplitReveal, SlashDraw, CountUp, Magnetic } from './anim';
import portrait from '../../../assets/portrait.jpg';

export const CV_URL = '/Abdalrhman-Ahmed-CV.pdf';

const D = INTRO_DELAY; // everything in the hero is timed from the end of the intro

const Hero = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  // Portrait drifts slower than the page and the light behind it drifts faster: a little depth.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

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
    <section ref={sectionRef} id="home" className="relative overflow-hidden pt-24 md:pt-32 pb-10 md:pb-20">
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute -top-40 end-[-10%] w-[620px] h-[620px] rounded-full bg-white/[0.045] blur-[120px]"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">
        <div>
          {/* Name row. On mobile the small portrait wipes in next to it. */}
          <div className="flex items-center gap-4 mb-6 lg:mb-8">
            <motion.img
              src={portrait}
              alt=""
              initial={{ clipPath: 'inset(0% 0% 100% 0% round 16px)', scale: 1.15 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1 }}
              transition={{ duration: 1.1, ease: CUT, delay: D }}
              className="lg:hidden w-[76px] h-[76px] rounded-2xl object-cover object-[50%_18%] ring-1 ring-white/10"
            />
            <div className="overflow-hidden">
              <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: D + 0.1 }}>
                <p className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-white">{t('hero.name')}</p>
                <p className="mt-1 text-[13px] md:text-sm text-white/55 leading-snug max-w-[280px] md:max-w-none">{t('hero.role')}</p>
              </motion.div>
            </div>
          </div>

          <SplitReveal
            as="h1"
            onMount
            text={t('hero.mainHeadline')}
            delay={D + 0.15}
            stagger={0.075}
            className="text-[40px] leading-[1.02] sm:text-6xl lg:text-[76px] lg:leading-[0.98] font-extrabold tracking-[-0.045em] text-white"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: D + 0.55 }}
            className="mt-5 md:mt-6 text-base md:text-lg text-white/60 leading-relaxed max-w-xl"
          >
            {t('hero.subHeadline')}
          </motion.p>

          {/* The three skills cut in one after another */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: D + 0.7 } } }}
            className="mt-7 md:mt-9 grid grid-cols-3 gap-2 md:gap-3 max-w-2xl"
          >
            {skills.map((s) => (
              <motion.div
                key={s.n}
                variants={{
                  hidden: { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 20 },
                  show: { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, transition: { duration: 0.9, ease: CUT } },
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-3 md:p-4 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.06]"
              >
                {/* playhead sweeps across on hover */}
                <span className="pointer-events-none absolute top-0 bottom-0 w-px bg-white/70 start-0 opacity-0 group-hover:opacity-100 group-hover:start-full transition-[inset-inline-start,opacity] duration-700 ease-[cubic-bezier(.76,0,.24,1)]" />
                <span className="block text-[10px] md:text-xs font-bold text-white/40 mb-2 tabular-nums">{s.n}</span>
                <span className="block text-sm md:text-base font-bold text-white leading-tight">
                  <span className="md:hidden">{s.short}</span>
                  <span className="hidden md:inline">{s.full}</span>
                </span>
                <span className="block mt-1 text-[10.5px] md:text-xs text-white/45 leading-snug">{s.desc}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: D + 1 }}
            className="mt-6 md:mt-8 grid grid-cols-2 sm:flex gap-2 md:gap-3"
          >
            <Magnetic className="flex">
              <a
                href="#work"
                className="group flex-1 relative overflow-hidden inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-7 py-3.5 rounded-xl whitespace-nowrap bg-white text-black text-sm md:text-base font-semibold"
              >
                <span className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.07] transition-colors" />
                <span className="relative">{t('hero.cta.portfolio')}</span>
                <ArrowDownRight size={17} className="relative shrink-0 rtl:-scale-x-100 transition-transform duration-500 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic className="flex">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 relative overflow-hidden inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 md:px-7 py-3.5 rounded-xl whitespace-nowrap border border-white/15 text-white hover:text-black text-sm md:text-base font-semibold transition-colors duration-500"
              >
                {/* white fill rises from the bottom on hover */}
                <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(.76,0,.24,1)]" />
                <Download size={16} className="relative shrink-0" />
                <span className="relative">{t('hero.downloadCV')}</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Desktop portrait: revealed by a slanted wipe, the angle of the "//" mark */}
        <div className="hidden lg:block relative">
          <motion.div
            initial={{ clipPath: 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)' }}
            animate={{ clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)' }}
            transition={{ duration: 1.4, ease: CUT, delay: D + 0.05 }}
            className="relative aspect-[4/5] rounded-[28px] overflow-hidden ring-1 ring-white/10"
          >
            <motion.div style={{ y: imgY }} className="absolute inset-[-6%_0]">
              <motion.img
                src={portrait}
                alt="Abdalrhman Ahmed"
                initial={{ scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: EASE, delay: D + 0.05 }}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.div>
          <SlashDraw onMount delay={D + 1.1} className="absolute -bottom-6 -start-8 h-16 w-auto text-white" />
        </div>
      </div>

      {/* Stats: the frame lines draw in, then the numbers count up */}
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 mt-10 md:mt-16">
        <div className="relative grid grid-cols-3">
          {[0, 1].map((k) => (
            <motion.span
              key={k}
              aria-hidden="true"
              className={`absolute inset-x-0 h-px bg-white/10 origin-left rtl:origin-right ${k ? 'bottom-0' : 'top-0'}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: CUT, delay: D + 0.9 + k * 0.1 }}
            />
          ))}
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: D + 1.1 + i * 0.08 }}
              className={`relative py-4 md:py-6 text-center lg:text-start lg:px-6 ${i > 0 ? 'border-s border-white/10' : ''}`}
            >
              <div className="text-2xl md:text-4xl font-extrabold tracking-[-0.03em] text-white tabular-nums" dir="ltr">
                {s.text ?? (
                  <>
                    <CountUp value={s.value!} delay={D + 1.1} />
                    <span className="text-white/50">{s.suffix}</span>
                  </>
                )}
              </div>
              <div className="mt-1 text-[10px] md:text-xs font-medium uppercase tracking-[0.12em] text-white/45">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
