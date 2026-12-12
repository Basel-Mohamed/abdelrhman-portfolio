import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { INTRO_ON, CUT, SlashDraw } from './anim';

/*
  Opening title, once per visit (about 1.3s).
  Hard cuts between the three skills, then the wordmark, then the screen is cut along
  the angle of the "//" mark and the two halves slide apart to reveal the site.
*/
const SEAM_TOP = 57; // % from the left where the cut meets the top edge
const SEAM_BOTTOM = 43; // % where it meets the bottom edge

const Intro = () => {
  const { t } = useLanguage();
  const [show, setShow] = useState(INTRO_ON);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!show) return;
    try { sessionStorage.setItem('cut-intro', '1'); } catch { /* private mode */ }
    const root = document.documentElement;
    root.style.overflow = 'hidden';

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const f = Math.floor(((now - start) / 1000) * 25);
      const txt = `00:00:${String(Math.floor(f / 25)).padStart(2, '0')}:${String(f % 25).padStart(2, '0')}`;
      document.querySelectorAll<HTMLElement>('[data-tc]').forEach((el) => (el.textContent = txt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timers = [250, 500, 750].map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    timers.push(setTimeout(() => setShow(false), 1250));
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      root.style.overflow = '';
    };
  }, [show]);

  const words = [t('hero.skill1'), t('hero.skill2'), t('hero.skill3')];

  // The same frame is drawn in both halves, so the wordmark itself gets cut in two.
  const frame = () => (
    <div className="absolute inset-0 bg-[#0B0B0B] flex items-center justify-center">
      {step < 3 ? (
        <span className="text-5xl md:text-8xl font-extrabold tracking-[-0.05em] text-white">{words[step]}.</span>
      ) : (
        <span dir="ltr" className="inline-flex items-center gap-1 text-5xl md:text-8xl font-extrabold tracking-[-0.05em] text-white">
          abdalrhman
          <SlashDraw onMount className="h-[0.62em] w-auto" />
        </span>
      )}
      <div dir="ltr" className="absolute bottom-6 inset-x-6 md:bottom-10 md:inset-x-10 flex justify-between text-[11px] md:text-xs font-medium tracking-[0.18em] uppercase text-white/45 tabular-nums">
        <span>Abdalrhman Ahmed</span>
        <span data-tc>00:00:00:00</span>
      </div>
    </div>
  );

  const panel = (side: 'a' | 'b') => (
    <motion.div
      key={side}
      className="absolute inset-0"
      style={{
        clipPath:
          side === 'a'
            ? `polygon(0 0, ${SEAM_TOP}% 0, ${SEAM_BOTTOM}% 100%, 0 100%)`
            : `polygon(${SEAM_TOP}% 0, 100% 0, 100% 100%, ${SEAM_BOTTOM}% 100%)`,
      }}
      exit={{ x: side === 'a' ? '-105%' : '105%', y: side === 'a' ? '6%' : '-6%' }}
      transition={{ duration: 0.85, ease: CUT }}
    >
      {frame()}
    </motion.div>
  );

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[200]" aria-hidden="true" exit={{ opacity: 1 }} transition={{ duration: 0.85 }}>
          {panel('a')}
          {panel('b')}
          {/* the blade: a white line along the seam just before the halves split */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.line
              x1={SEAM_TOP}
              y1={0}
              x2={SEAM_BOTTOM}
              y2={100}
              stroke="white"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1 }}
              exit={{ opacity: 0 }}
              transition={{ pathLength: { duration: 0.35, delay: 0.85, ease: CUT }, opacity: { duration: 0.2 } }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;
