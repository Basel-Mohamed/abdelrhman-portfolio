import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ArrowUpRight } from 'lucide-react';
import { Eyebrow } from './Mark';
import { CUT, EASE, SplitReveal, Reveal, CutLine } from './anim';
import { useLanguage } from '../context/LanguageContext';

import mgThumb from '../../../assets/work/mg.jpg';
import dongfengThumb from '../../../assets/work/dongfeng.jpg';
import alzheimerThumb from '../../../assets/work/alzheimer.jpg';
import molhemThumb from '../../../assets/work/molhem.jpg';
import abdelwahabThumb from '../../../assets/work/abdelwahab.jpg';
import gameThumb from '../../../assets/work/game.jpg';

type Txt = { en: string; ar: string };
type Skill = 'edit' | 'motion' | 'ai';
type Project = {
  id: string; // YouTube video id (unlisted)
  thumb: string;
  vertical: boolean;
  title: Txt;
  category: Txt;
  role: Txt;
  skill: Skill;
};

const projects: Project[] = [
  {
    id: 'QnNGyYHdMt0', thumb: mgThumb, vertical: true,
    title: { en: 'MG GT', ar: 'MG GT' },
    category: { en: 'Automotive', ar: 'السيارات' },
    role: { en: 'Video Editing', ar: 'مونتاج' },
    skill: 'edit',
  },
  {
    id: 'DQP3OQm61Dc', thumb: dongfengThumb, vertical: true,
    title: { en: 'Dongfeng Mage', ar: 'Dongfeng Mage' },
    category: { en: 'Automotive', ar: 'السيارات' },
    role: { en: 'Video Editing', ar: 'مونتاج' },
    skill: 'edit',
  },
  {
    id: '1GlOMOQel_w', thumb: alzheimerThumb, vertical: true,
    title: { en: 'Alzheimer’s Awareness', ar: 'التوعية بمرض الزهايمر' },
    category: { en: 'Healthcare', ar: 'الرعاية الصحية' },
    role: { en: 'AI Video Creation', ar: 'فيديو بالذكاء الاصطناعي' },
    skill: 'ai',
  },
  {
    id: 'wrX6PW9Z2Xg', thumb: molhemThumb, vertical: true,
    title: { en: 'Molhem', ar: 'مُلهم' },
    category: { en: 'Social Content', ar: 'محتوى سوشيال' },
    role: { en: 'Editing & Motion Graphics', ar: 'مونتاج وموشن جرافيك' },
    skill: 'motion',
  },
  {
    id: '_lzQGNhJOio', thumb: abdelwahabThumb, vertical: false,
    title: { en: 'Abdelwahab Book Promo', ar: 'إعلان كتاب عبد الوهاب' },
    category: { en: 'Publishing', ar: 'النشر' },
    role: { en: 'AI Animation', ar: 'أنيميشن بالذكاء الاصطناعي' },
    skill: 'ai',
  },
  {
    id: 'uYg7-XtktFY', thumb: gameThumb, vertical: false,
    title: { en: 'Bonto Card Game Explainer', ar: 'شرح لعبة بونطو' },
    category: { en: 'Explainer', ar: 'فيديو شرح' },
    role: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
    skill: 'motion',
  },
];

const DRIVE_URL = 'https://drive.google.com/drive/u/1/folders/19MoOFdx__BZsQSN6X3gl00CX0UdksrVy';

const WorkCard = ({ p, lang, onOpen, index }: { p: Project; lang: 'en' | 'ar'; onOpen: () => void; index: number }) => (
  <motion.button
    layout
    type="button"
    onClick={onOpen}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '-60px 0px' }}
    variants={{
      hidden: { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 40 },
      show: { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, transition: { duration: 1.05, ease: CUT, delay: (index % 4) * 0.08 } },
    }}
    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
    className={`group relative w-full overflow-hidden rounded-2xl bg-white/[0.04] text-start ring-1 ring-white/10 hover:ring-white/40 transition-[box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
      p.vertical ? 'aspect-[9/16]' : 'aspect-video'
    }`}
    aria-label={`${p.title[lang]}, ${p.role[lang]}`}
  >
    <motion.div
      className="absolute inset-0"
      variants={{ hidden: { scale: 1.3 }, show: { scale: 1, transition: { duration: 1.6, ease: EASE, delay: (index % 4) * 0.08 } } }}
    >
      <img
        src={p.thumb}
        alt={p.title[lang]}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] grayscale-[35%] group-hover:grayscale-0"
      />
    </motion.div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

    <span className="absolute top-3 end-3 w-10 h-10 md:w-11 md:h-11 rounded-full bg-black/40 backdrop-blur-md ring-1 ring-white/25 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black group-hover:scale-110 transition-[background-color,color,transform] duration-500">
      <Play size={16} className="ms-0.5 fill-current" />
    </span>

    <span aria-hidden="true" className="absolute bottom-0 inset-x-0 h-[2px] bg-white/15">
      <span className="block h-full bg-white origin-left rtl:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-[2400ms] ease-linear" />
    </span>
    <div className="absolute bottom-0 inset-x-0 p-3.5 md:p-5 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
      <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">{p.category[lang]}</p>
      <h3 className="mt-1 text-white font-bold text-sm md:text-lg leading-tight">{p.title[lang]}</h3>
      <p className="mt-0.5 text-white/70 text-[11px] md:text-sm">{p.role[lang]}</p>
    </div>
  </motion.button>
);

const Work = () => {
  const { t, language } = useLanguage();
  const lang = (language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | Skill>('all');

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  const shown = projects.filter((p) => filter === 'all' || p.skill === filter);
  const verticals = shown.filter((p) => p.vertical);
  const horizontals = shown.filter((p) => !p.vertical);

  const filters: { key: 'all' | Skill; label: string }[] = [
    { key: 'all', label: t('work.filter.all') },
    { key: 'edit', label: t('work.filter.edit') },
    { key: 'motion', label: t('work.filter.motion') },
    { key: 'ai', label: t('work.filter.ai') },
  ];

  return (
    <section id="work" className="relative py-16 md:py-28">
      <CutLine />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 md:mb-12">
          <div>
            <Eyebrow>{t('work.eyebrow')}</Eyebrow>
            <SplitReveal text={t('work.title')} className="text-3xl md:text-5xl font-extrabold tracking-[-0.035em] text-white" />
            <Reveal delay={0.2}>
              <p className="mt-3 text-white/55 max-w-xl leading-relaxed">{t('work.subtitle')}</p>
            </Reveal>
          </div>

          <div className="flex gap-1.5 overflow-x-auto -mx-5 px-5 md:mx-0 md:px-0 pb-1 [scrollbar-width:none]" role="tablist">
            {filters.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  filter === f.key ? 'text-black' : 'text-white/65 hover:text-white'
                }`}
              >
                {filter === f.key && (
                  <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className="absolute inset-0 rounded-full border border-white/15" />
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {verticals.length > 0 && (
            <motion.div key={`v-${filter}`} layout className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {verticals.map((p, i) => (
                <WorkCard key={p.id} p={p} lang={lang} index={i} onOpen={() => setActive(p)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          {horizontals.length > 0 && (
            <motion.div key={`h-${filter}`} layout className={`grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5 ${verticals.length ? 'mt-3 md:mt-5' : ''}`}>
              {horizontals.map((p, i) => (
                <WorkCard key={p.id} p={p} lang={lang} index={i} onOpen={() => setActive(p)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <a
          href={DRIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors"
        >
          {t('work.more')}
          <ArrowUpRight size={16} className="rtl:-scale-x-100" />
        </a>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title[lang]}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-4 end-4 md:top-6 md:end-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <motion.div
              initial={{ clipPath: 'inset(50% 0% 50% 0%)', opacity: 0 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              exit={{ clipPath: 'inset(50% 0% 50% 0%)', opacity: 0 }}
              transition={{ duration: 0.6, ease: CUT }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10"
                style={
                  active.vertical
                    ? { height: 'min(78vh, 160vw)', aspectRatio: '9 / 16' }
                    : { width: 'min(92vw, 142vh)', aspectRatio: '16 / 9' }
                }
              >
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title={active.title[lang]}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg">{active.title[lang]}</p>
                <p className="text-white/55 text-sm">{active.category[lang]}, {active.role[lang]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;
