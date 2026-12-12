import React, { useEffect, useRef } from 'react';
import { motion, useInView, useSpring, animate } from 'motion/react';

/*
  The motion language of the site is "the cut", taken from the "//" mark:
  things do not fade in softly, they are revealed through a mask, the way a shot cuts in.
  - EASE: long, confident ease-out for reveals.
  - CUT: sharp in-out for wipes and lines.
*/
export const EASE = [0.22, 1, 0.36, 1] as const;
export const CUT = [0.76, 0, 0.24, 1] as const;

const readIntro = () => {
  try {
    return !sessionStorage.getItem('cut-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
};

// The intro plays once per visit. The hero waits for it.
export const INTRO_ON = typeof window !== 'undefined' && readIntro();
export const INTRO_DELAY = INTRO_ON ? 1.3 : 0.15;

const inView = { once: true, margin: '-70px 0px' } as const;

/* Words rise out of a mask, one after another. Works for Arabic too, because we split on spaces. */
export const SplitReveal = ({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.06,
  onMount = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'p';
  className?: string;
  delay?: number;
  stagger?: number;
  onMount?: boolean;
}) => {
  const Tag = motion[as];
  const words = text.split(' ');
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: inView };
  return (
    <Tag
      key={text}
      className={className}
      aria-label={text}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span aria-hidden="true" className="inline-block overflow-hidden align-top pb-[0.14em] -mb-[0.14em] pt-[0.08em] -mt-[0.08em]">
            <motion.span
              className="inline-block origin-bottom-left rtl:origin-bottom-right"
              variants={{
                hidden: { y: '115%', rotate: 5 },
                show: { y: '0%', rotate: 0, transition: { duration: 0.95, ease: EASE } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </Tag>
  );
};

/* Plain rise and fade, for paragraphs and blocks. */
export const Reveal = ({
  children,
  className = '',
  delay = 0,
  y = 28,
  onMount = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  onMount?: boolean;
}) => {
  const to = { opacity: 1, y: 0 };
  const trigger = onMount ? { animate: to } : { whileInView: to, viewport: inView };
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} {...trigger} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
};

/* Parent and child variants for staggered lists. */
export const stagger = (each = 0.06, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
});
export const riseChild = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
// A shot cutting in: the frame opens from the bottom edge.
export const wipeChild = {
  hidden: { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 30 },
  show: { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, transition: { duration: 1.05, ease: CUT } },
};
export const inViewProps = { initial: 'hidden', whileInView: 'show', viewport: inView } as const;

/* The line at the top of each section draws across like a timeline, with a bright playhead passing over it. */
export const CutLine = () => (
  <div className="pointer-events-none absolute top-0 inset-x-0 h-px overflow-hidden" aria-hidden="true">
    <motion.div
      className="absolute inset-0 bg-white/[0.09] origin-left rtl:origin-right"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: CUT }}
    />
    <motion.div
      className="absolute top-0 h-px w-48 bg-gradient-to-r from-transparent via-white to-transparent"
      initial={{ left: '-12rem' }}
      whileInView={{ left: '105%' }}
      viewport={{ once: true }}
      transition={{ duration: 1.8, ease: CUT, delay: 0.15 }}
    />
  </div>
);

/* The "//" mark, each bar slicing in along its own angle.
   The trigger sits on the <svg> itself: the bars start outside it, so they could never be "seen" on their own. */
export const SlashDraw = ({ className = '', delay = 0, onMount = false }: { className?: string; delay?: number; onMount?: boolean }) => {
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true } };
  return (
    <motion.svg
      viewBox="0 0 30 20"
      className={`overflow-hidden ${className}`}
      aria-hidden="true"
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: delay } } }}
    >
      {['M9 0h5L7 20H2z', 'M20 0h5l-7 20h-5z'].map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="currentColor"
          variants={{
            hidden: { x: 9, y: -24, opacity: 0 },
            show: { x: 0, y: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
          }}
        />
      ))}
    </motion.svg>
  );
};

/* Counts up once when seen. Always lands on the real number, even if frames are paused. */
export const CountUp = ({ value, delay = 0 }: { value: number; delay?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  useEffect(() => {
    if (!seen || !ref.current) return;
    const el = ref.current;
    // `delay` is measured from page load, so a counter scrolled into view later starts right away.
    const wait = Math.max(0, delay - performance.now() / 1000);
    const ctrl = animate(0, value, {
      duration: 1.8,
      delay: wait,
      ease: EASE,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    const safety = setTimeout(() => (el.textContent = String(value)), (wait + 2.2) * 1000);
    return () => { ctrl.stop(); clearTimeout(safety); };
  }, [seen, value, delay]);
  return <span ref={ref}>0</span>;
};

/* Buttons lean toward the mouse a little. Mouse only, never on touch. */
export const Magnetic = ({ children, className = '', strength = 0.28 }: { children: React.ReactNode; className?: string; strength?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.6 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.6 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
};
