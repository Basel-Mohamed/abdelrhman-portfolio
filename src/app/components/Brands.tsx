import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

import jaecoo from '../../../assets/brands/jaecoo.png';
import mitsubishi from '../../../assets/brands/mitsubishi.png';
import mg from '../../../assets/brands/mg.png';
import dongfeng from '../../../assets/brands/dongfeng.png';
import bajaj from '../../../assets/brands/bajaj.png';
import abc from '../../../assets/brands/abc.png';
import regent from '../../../assets/brands/regent.png';
import akm from '../../../assets/brands/akm.png';
import farben from '../../../assets/brands/farben.png';
import royal from '../../../assets/brands/royal.png';
import dasta from '../../../assets/brands/dasta.png';
import refaey from '../../../assets/brands/refaey.png';
import diwan from '../../../assets/brands/diwan.png';
import hawary from '../../../assets/brands/hawary.png';

type Brand = { name: string; src: string; h: number };

// h = logo height in px, tuned so wide wordmarks and square badges look the same size
const rowOne: Brand[] = [
  { name: 'Omoda | Jaecoo', src: jaecoo, h: 16 },
  { name: 'Mitsubishi Motors', src: mitsubishi, h: 50 },
  { name: 'MG', src: mg, h: 50 },
  { name: 'Dongfeng', src: dongfeng, h: 54 },
  { name: 'Bajaj', src: bajaj, h: 54 },
  { name: 'Bank ABC', src: abc, h: 28 },
  { name: 'Regent', src: regent, h: 28 },
];

const rowTwo: Brand[] = [
  { name: 'AKM Constructions', src: akm, h: 42 },
  { name: 'Farben', src: farben, h: 44 },
  { name: 'Royal', src: royal, h: 50 },
  { name: 'Dasta', src: dasta, h: 40 },
  { name: 'Al Refaey', src: refaey, h: 50 },
  { name: 'Diwan', src: diwan, h: 36 },
  { name: 'Hawary', src: hawary, h: 40 },
];

const LogoCard = ({ brand }: { brand: Brand }) => (
  <div
    className="brand-card group shrink-0 w-40 h-24 md:w-48 md:h-28 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] flex items-center justify-center px-5 transition-all duration-300 hover:bg-white dark:hover:bg-white hover:border-[#4cc8ed]/60 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#4cc8ed]/15"
    title={brand.name}
  >
    <img
      src={brand.src}
      alt={brand.name}
      loading="lazy"
      draggable={false}
      style={{ height: brand.h, maxWidth: '100%' }}
      className="brand-logo object-contain select-none transition-all duration-300"
    />
  </div>
);

const MarqueeRow = ({ brands, reverse, duration }: { brands: Brand[]; reverse?: boolean; duration: number }) => (
  <div dir="ltr" className="brand-row relative overflow-hidden py-2">
    <div
      className="brand-track flex w-max gap-4 md:gap-5"
      style={{ animation: `${reverse ? 'brand-marquee-rev' : 'brand-marquee'} ${duration}s linear infinite` }}
    >
      {[...brands, ...brands].map((b, i) => (
        <LogoCard key={`${b.name}-${i}`} brand={b} />
      ))}
    </div>
  </div>
);

const Brands = () => {
  const { t } = useLanguage();
  const sectors = ['brands.sector1', 'brands.sector2', 'brands.sector3', 'brands.sector4', 'brands.sector5', 'brands.sector6'];

  return (
    <section id="brands" className="py-20 bg-white dark:bg-[#0f172a] relative overflow-hidden transition-colors duration-500">
      <style>{`
        @keyframes brand-marquee { from { transform: translateX(0); } to { transform: translateX(calc(-50% - 0.5rem)); } }
        @keyframes brand-marquee-rev { from { transform: translateX(calc(-50% - 0.5rem)); } to { transform: translateX(0); } }
        .brand-row { -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
        .brand-row:hover .brand-track { animation-play-state: paused !important; }
        .brand-logo { filter: brightness(0); opacity: 0.5; }
        .dark .brand-logo { filter: brightness(0) invert(1); opacity: 0.7; }
        .brand-card:hover .brand-logo, .dark .brand-card:hover .brand-logo { filter: none; opacity: 1; }
        @media (prefers-reduced-motion: reduce) { .brand-track { animation: none !important; flex-wrap: wrap; justify-content: center; width: 100%; } }
      `}</style>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#4cc8ed]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 text-[#4cc8ed] text-sm font-bold tracking-[0.25em] uppercase mb-4"
          >
            <span className="w-8 h-[2px] bg-[#4cc8ed]" />
            {t('brands.eyebrow')}
            <span className="w-8 h-[2px] bg-[#4cc8ed]" />
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white"
          >
            {t('brands.title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t('brands.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 justify-center mt-6"
          >
            {sectors.map((key, i) => (
              <span
                key={key}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  i === 0
                    ? 'border-[#4cc8ed]/60 text-[#4cc8ed] bg-[#4cc8ed]/5'
                    : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {t(key)}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex flex-col gap-3 md:gap-4 max-w-[1440px] mx-auto"
      >
        <MarqueeRow brands={rowOne} duration={38} />
        <MarqueeRow brands={rowTwo} duration={42} reverse />
      </motion.div>
    </section>
  );
};

export default Brands;
