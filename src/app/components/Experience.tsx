import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Eyebrow } from './Mark';
import { CUT, EASE, SplitReveal, CutLine } from './anim';

type Job = { id: number; initials: string; current: boolean; tags: string[] };

// Most recent first. Text lives in LanguageContext under exp.*{id}
const jobs: Job[] = [
  { id: 4, initials: 'FW', current: true, tags: ['Automotive', 'Banking', 'Publishing', 'ATL'] },
  { id: 3, initials: 'AMC', current: true, tags: ['Farben', 'AKM Constructions'] },
  { id: 2, initials: 'BZ', current: false, tags: ['Bajaj', 'Podcasts'] },
  { id: 1, initials: 'MU', current: false, tags: ['F&B', 'Restaurants'] },
];

const Experience = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(jobs[0].id);
  // The timeline line on the side fills as you scroll through the jobs.
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative py-16 md:py-28">
      <CutLine />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-20">
        <div className="lg:sticky lg:top-28 self-start">
          <Eyebrow>{t('exp.eyebrow')}</Eyebrow>
          <SplitReveal text={t('exp.title')} className="text-3xl md:text-5xl font-extrabold tracking-[-0.035em] text-white" />
        </div>

        <div ref={listRef} className="relative flex flex-col gap-2.5 ps-6 md:ps-8">
          {/* timeline: grey track, white fill driven by scroll */}
          <span aria-hidden="true" className="absolute start-[5px] md:start-[7px] top-3 bottom-3 w-px bg-white/10" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute start-[5px] md:start-[7px] top-3 bottom-3 w-px bg-white origin-top"
          />
          {jobs.map((job, i) => {
            const isOpen = open === job.id;
            return (
              <div key={job.id} className="relative">
                {/* the dot on the timeline lights up as the job comes in */}
                <motion.span
                  aria-hidden="true"
                  className="absolute -start-6 md:-start-8 top-[30px] md:top-[34px] w-[11px] h-[11px] md:w-[15px] md:h-[15px] rounded-full border border-white/30 bg-[#0B0B0B]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1, backgroundColor: '#ffffff', borderColor: '#ffffff' }}
                  viewport={{ once: true, margin: '-35% 0px -35% 0px' }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              <motion.div
                initial={{ clipPath: 'inset(0% 100% 0% 0% round 16px)', opacity: 0 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
                viewport={{ once: true, margin: '-40px 0px' }}
                transition={{ duration: 1, ease: CUT, delay: i * 0.08 }}
                className={`relative rounded-2xl border transition-colors duration-500 ${isOpen ? 'border-white/20 bg-white/[0.04]' : 'border-white/10 hover:border-white/20 hover:bg-white/[0.02]'}`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : job.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-3 md:gap-4 p-4 md:p-5 text-start"
                >
                  <span className={`shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-[11px] md:text-xs font-extrabold tracking-tight ${isOpen ? 'bg-white text-black' : 'bg-white/[0.08] text-white'}`} dir="ltr">
                    {job.initials}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[15px] md:text-lg font-bold text-white leading-snug">{t(`exp.role${job.id}`)}</span>
                    <span className="block mt-0.5 text-xs md:text-sm text-white/50">
                      {t(`exp.company${job.id}`)}, {t(`exp.date${job.id}`)}
                    </span>
                  </span>
                  {job.current && (
                    <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      {t('exp.now')}
                    </span>
                  )}
                  <Plus size={18} className={`shrink-0 text-white/50 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: CUT }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 md:px-5 pb-5 md:ps-[84px]">
                        <ul className="space-y-2">
                          {['a', 'b'].map((k, bi) => (
                            <motion.li
                              key={k}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.5, ease: EASE, delay: 0.12 + bi * 0.07 }}
                              className="relative ps-4 text-sm md:text-[15px] text-white/70 leading-relaxed"
                            >
                              <span className="absolute start-0 top-[0.7em] w-2 h-[2px] bg-white/60" />
                              {t(`exp.b${job.id}${k}`)}
                            </motion.li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                          {job.tags.map((tag) => (
                            <span key={tag} className="px-2.5 py-1 rounded-full bg-white/[0.07] text-[11px] font-medium text-white/65">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
