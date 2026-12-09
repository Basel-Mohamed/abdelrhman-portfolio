import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

import mgThumb from '../../../assets/work/mg.jpg';
import dongfengThumb from '../../../assets/work/dongfeng.jpg';
import alzheimerThumb from '../../../assets/work/alzheimer.jpg';
import molhemThumb from '../../../assets/work/molhem.jpg';
import abdelwahabThumb from '../../../assets/work/abdelwahab.jpg';
import gameThumb from '../../../assets/work/game.jpg';

type Txt = { en: string; ar: string };
type Project = {
  id: string; // YouTube video id (unlisted)
  thumb: string;
  vertical: boolean;
  title: Txt;
  category: Txt;
  role: Txt;
};

const projects: Project[] = [
  {
    id: 'QnNGyYHdMt0', thumb: mgThumb, vertical: true,
    title: { en: 'MG GT', ar: 'MG GT' },
    category: { en: 'Automotive', ar: 'السيارات' },
    role: { en: 'Video Editing', ar: 'مونتاج' },
  },
  {
    id: 'DQP3OQm61Dc', thumb: dongfengThumb, vertical: true,
    title: { en: 'Dongfeng Mage', ar: 'Dongfeng Mage' },
    category: { en: 'Automotive', ar: 'السيارات' },
    role: { en: 'Video Editing', ar: 'مونتاج' },
  },
  {
    id: '1GlOMOQel_w', thumb: alzheimerThumb, vertical: true,
    title: { en: 'Alzheimer’s Awareness', ar: 'التوعية بمرض الزهايمر' },
    category: { en: 'Healthcare', ar: 'الرعاية الصحية' },
    role: { en: 'AI Video Creation', ar: 'فيديو بالذكاء الاصطناعي' },
  },
  {
    id: 'wrX6PW9Z2Xg', thumb: molhemThumb, vertical: true,
    title: { en: 'Molhem', ar: 'مُلهم' },
    category: { en: 'Social Content', ar: 'محتوى سوشيال' },
    role: { en: 'Editing & Motion Graphics', ar: 'مونتاج وموشن جرافيك' },
  },
  {
    id: 'iWc8M0oUllA', thumb: abdelwahabThumb, vertical: false,
    title: { en: 'Abdelwahab Book Promo', ar: 'إعلان كتاب عبد الوهاب' },
    category: { en: 'Publishing', ar: 'النشر' },
    role: { en: 'AI Animation', ar: 'أنيميشن بالذكاء الاصطناعي' },
  },
  {
    id: 'uYg7-XtktFY', thumb: gameThumb, vertical: false,
    title: { en: 'Bonto Card Game Explainer', ar: 'شرح لعبة بونطو' },
    category: { en: 'Explainer', ar: 'فيديو شرح' },
    role: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
  },
];

const WorkCard = ({ p, lang, onOpen, index }: { p: Project; lang: 'en' | 'ar'; onOpen: () => void; index: number }) => (
  <motion.button
    type="button"
    onClick={onOpen}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
    className={`group relative w-full overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 text-start shadow-lg shadow-slate-900/5 dark:shadow-black/30 ring-1 ring-slate-200 dark:ring-white/10 hover:ring-[#4cc8ed]/70 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4cc8ed] ${
      p.vertical ? 'aspect-[9/16]' : 'aspect-video'
    }`}
    aria-label={`${p.title[lang]}, ${p.role[lang]}`}
  >
    <img
      src={p.thumb}
      alt={p.title[lang]}
      loading="lazy"
      draggable={false}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white scale-90 opacity-80 group-hover:scale-100 group-hover:opacity-100 group-hover:bg-[#4cc8ed] group-hover:border-[#4cc8ed] transition-all duration-300 shadow-xl">
      <Play size={22} className="ms-0.5 fill-current" />
    </span>

    <div className="absolute bottom-0 inset-x-0 p-4 md:p-5">
      <span className="inline-block mb-2 px-2.5 py-1 rounded-full text-[10px] md:text-[11px] font-semibold tracking-wide uppercase bg-white/15 backdrop-blur-md text-white border border-white/20">
        {p.category[lang]}
      </span>
      <h3 className="text-white font-bold text-base md:text-lg leading-tight">{p.title[lang]}</h3>
      <p className="text-[#4cc8ed] text-xs md:text-sm font-medium mt-1">{p.role[lang]}</p>
    </div>
  </motion.button>
);

const Work = () => {
  const { t, language } = useLanguage();
  const lang = (language === 'ar' ? 'ar' : 'en') as 'en' | 'ar';
  const [active, setActive] = useState<Project | null>(null);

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

  const verticals = projects.filter((p) => p.vertical);
  const horizontals = projects.filter((p) => !p.vertical);

  return (
    <section id="work" className="py-20 bg-white dark:bg-[#0f172a] relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#4cc8ed]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-[#4cc8ed] text-sm font-bold tracking-[0.25em] uppercase mb-4"
          >
            <span className="w-8 h-[2px] bg-[#4cc8ed]" />
            {t('work.eyebrow')}
            <span className="w-8 h-[2px] bg-[#4cc8ed]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white"
          >
            {t('work.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t('work.subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {verticals.map((p, i) => (
            <WorkCard key={p.id} p={p} lang={lang} index={i} onOpen={() => setActive(p)} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
          {horizontals.map((p, i) => (
            <WorkCard key={p.id} p={p} lang={lang} index={i} onOpen={() => setActive(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title[lang]}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10"
                style={
                  active.vertical
                    ? { height: 'min(80vh, 160vw)', aspectRatio: '9 / 16' }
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
                <p className="text-[#4cc8ed] text-sm">{active.category[lang]} | {active.role[lang]}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;
