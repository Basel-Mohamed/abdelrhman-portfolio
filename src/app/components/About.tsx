import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Eyebrow } from './Mark';
import still1 from '../../../assets/work/mg.jpg';
import still2 from '../../../assets/work/alzheimer.jpg';
import still3 from '../../../assets/work/dongfeng.jpg';
import still4 from '../../../assets/work/game.jpg';

const tools = ['Premiere Pro', 'After Effects', 'Photoshop', 'Seedance', 'Kling', 'Veo', 'Higgsfield', 'Magnific', 'Adobe Firefly', 'ElevenLabs'];

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5 },
};

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-28 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-start">
        <motion.div {...reveal}>
          <Eyebrow>{t('about.eyebrow')}</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.08] text-white">
            {t('about.title')}
          </h2>
          <div className="mt-6 md:mt-8 space-y-4 md:space-y-5 text-base md:text-lg text-white/60 leading-relaxed">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </div>

          <div className="mt-8 md:mt-10 grid sm:grid-cols-[auto_1fr] gap-x-8 gap-y-3 text-sm">
            <span className="text-white/40 font-medium pt-1.5">{t('about.tools')}</span>
            <div className="flex flex-wrap gap-1.5" dir="ltr">
              {tools.map((tool) => (
                <span key={tool} className="px-3 py-1.5 rounded-full border border-white/10 text-white/75 text-xs font-medium">
                  {tool}
                </span>
              ))}
            </div>
            <span className="text-white/40 font-medium pt-3 sm:pt-0">{t('about.edu')}</span>
            <span className="text-white/75">{t('about.edu.value')}</span>
          </div>
        </motion.div>

        {/* Frames from real projects, video only */}
        <motion.div {...reveal} className="hidden lg:grid grid-cols-2 gap-3">
          <div className="space-y-3 mt-10">
            <img src={still1} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover rounded-2xl ring-1 ring-white/10" />
            <img src={still4} alt="" loading="lazy" className="w-full aspect-video object-cover rounded-2xl ring-1 ring-white/10" />
          </div>
          <div className="space-y-3">
            <img src={still2} alt="" loading="lazy" className="w-full aspect-video object-cover rounded-2xl ring-1 ring-white/10" />
            <img src={still3} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover rounded-2xl ring-1 ring-white/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
