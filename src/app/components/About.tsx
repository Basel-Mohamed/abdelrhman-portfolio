import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Eyebrow } from './Mark';
import { CUT, EASE, SplitReveal, CutLine, stagger, riseChild, inViewProps } from './anim';
import still1 from '../../../assets/work/mg.jpg';
import still2 from '../../../assets/work/alzheimer.jpg';
import still3 from '../../../assets/work/dongfeng.jpg';
import still4 from '../../../assets/work/game.jpg';

const tools = ['Premiere Pro', 'After Effects', 'Photoshop', 'Seedance', 'Kling', 'Veo', 'Higgsfield', 'Magnific', 'Adobe Firefly', 'ElevenLabs'];

const About = () => {
  const { t } = useLanguage();
  // The two columns of frames move at different speeds while you scroll.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const colA = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const colB = useTransform(scrollYProgress, [0, 1], [-30, 50]);

  const frame = (src: string, ratio: string, i: number) => (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px 0px' }}
      variants={{
        hidden: { clipPath: 'inset(100% 0% 0% 0% round 16px)' },
        show: { clipPath: 'inset(0% 0% 0% 0% round 16px)', transition: { duration: 1.2, ease: CUT, delay: i * 0.12 } },
      }}
      className={`relative overflow-hidden rounded-2xl ring-1 ring-white/10 ${ratio}`}
    >
      <motion.img
        src={src}
        alt=""
        loading="lazy"
        variants={{ hidden: { scale: 1.3 }, show: { scale: 1, transition: { duration: 1.8, ease: EASE, delay: i * 0.12 } } }}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </motion.div>
  );

  return (
    <section ref={ref} id="about" className="relative py-16 md:py-28">
      <CutLine />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-start">
        <div>
          <Eyebrow>{t('about.eyebrow')}</Eyebrow>
          <SplitReveal text={t('about.title')} className="text-3xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.08] text-white" />
          <motion.div {...inViewProps} variants={stagger(0.12, 0.25)} className="mt-6 md:mt-8 space-y-4 md:space-y-5 text-base md:text-lg text-white/60 leading-relaxed">
            <motion.p variants={riseChild}>{t('about.p1')}</motion.p>
            <motion.p variants={riseChild}>{t('about.p2')}</motion.p>
            <motion.p variants={riseChild}>{t('about.p3')}</motion.p>
          </motion.div>

          <div className="mt-8 md:mt-10 grid sm:grid-cols-[auto_1fr] gap-x-8 gap-y-3 text-sm">
            <span className="text-white/40 font-medium pt-1.5">{t('about.tools')}</span>
            <motion.div {...inViewProps} variants={stagger(0.035, 0.1)} className="flex flex-wrap gap-1.5">
              {[...tools, t('about.tools.more')].map((tool, i) => (
                <motion.span
                  key={tool}
                  dir={i < tools.length ? 'ltr' : undefined}
                  variants={{ hidden: { opacity: 0, scale: 0.7 }, show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } } }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    i < tools.length ? 'border border-white/10 text-white/75 hover:border-white/40 hover:text-white' : 'text-white/45'
                  }`}
                >
                  {tool}
                </motion.span>
              ))}
            </motion.div>
            <span className="text-white/40 font-medium pt-3 sm:pt-0">{t('about.edu')}</span>
            <span className="text-white/75">{t('about.edu.value')}</span>
          </div>
        </div>

        {/* Frames from real projects, video only */}
        <div className="hidden lg:grid grid-cols-2 gap-3">
          <motion.div style={{ y: colA }} className="space-y-3 mt-10">
            {frame(still1, 'aspect-[4/5]', 0)}
            {frame(still4, 'aspect-video', 2)}
          </motion.div>
          <motion.div style={{ y: colB }} className="space-y-3">
            {frame(still2, 'aspect-video', 1)}
            {frame(still3, 'aspect-[4/5]', 3)}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
