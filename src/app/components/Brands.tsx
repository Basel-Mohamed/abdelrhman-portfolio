import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Eyebrow } from './Mark';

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
const brands: Brand[] = [
  { name: 'MG', src: mg, h: 40 },
  { name: 'Mitsubishi Motors', src: mitsubishi, h: 40 },
  { name: 'Omoda | Jaecoo', src: jaecoo, h: 13 },
  { name: 'Dongfeng', src: dongfeng, h: 42 },
  { name: 'Bajaj', src: bajaj, h: 42 },
  { name: 'Bank ABC', src: abc, h: 22 },
  { name: 'Regent', src: regent, h: 22 },
  { name: 'Farben', src: farben, h: 34 },
  { name: 'AKM Constructions', src: akm, h: 32 },
  { name: 'Royal', src: royal, h: 40 },
  { name: 'Dasta', src: dasta, h: 32 },
  { name: 'Al Refaey', src: refaey, h: 40 },
  { name: 'Diwan', src: diwan, h: 28 },
  { name: 'Hawary', src: hawary, h: 32 },
];

const sectors = Array.from({ length: 10 }, (_, i) => `brands.sector${i + 1}`);

const Brands = () => {
  const { t } = useLanguage();

  return (
    <section id="brands" className="py-16 md:py-28 border-t border-white/[0.06]">
      <style>{`
        .brand-logo { filter: brightness(0) invert(1); opacity: .72; transition: filter .3s, opacity .3s; }
        .brand-tile:hover, .brand-tile:focus-visible { background: #fff; border-color: #fff; }
        .brand-tile:hover .brand-logo, .brand-tile:focus-visible .brand-logo { filter: none; opacity: 1; }
      `}</style>

      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-12">
          <Eyebrow>{t('brands.eyebrow')}</Eyebrow>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.035em] text-white">{t('brands.title')}</h2>
          <p className="mt-3 text-white/55">{t('brands.subtitle')}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {sectors.map((key) => (
              <span key={key} className="px-3 py-1.5 rounded-full border border-white/10 text-xs font-medium text-white/65">
                {t(key)}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2 md:gap-3"
          dir="ltr"
        >
          {brands.map((b) => (
            <div
              key={b.name}
              tabIndex={0}
              title={b.name}
              className="brand-tile h-[72px] md:h-24 rounded-xl md:rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center px-4 transition-colors duration-300 outline-none"
            >
              <img
                src={b.src}
                alt={b.name}
                loading="lazy"
                draggable={false}
                style={{ height: b.h, maxWidth: '100%' }}
                className="brand-logo object-contain select-none"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Brands;
