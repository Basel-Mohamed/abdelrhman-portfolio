import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Download, ArrowUpRight } from 'lucide-react';
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { Eyebrow } from './Mark';
import { CUT, SplitReveal, Reveal, CutLine, Magnetic } from './anim';
import { CV_URL } from './Hero';

const Contact = () => {
  const { t } = useLanguage();

  const items = [
    { icon: <FaWhatsapp size={18} />, label: t('contact.whatsapp'), value: '+20 102 089 1466', href: 'https://wa.me/201020891466', ltr: true },
    { icon: <Mail size={18} />, label: t('contact.email'), value: 'abdalrhmanah66@gmail.com', href: 'mailto:abdalrhmanah66@gmail.com', ltr: true },
    { icon: <FaLinkedinIn size={17} />, label: t('contact.linkedin'), value: 'Abdalrhman Ahmed', href: 'https://www.linkedin.com/in/abdalrhman-ahmed-1a476031b', ltr: true },
    { icon: <MapPin size={18} />, label: t('contact.location'), value: t('contact.location.value') },
  ];

  return (
    <section id="contact" className="relative py-16 md:py-28">
      <CutLine />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        <div>
          <Eyebrow>{t('contact.eyebrow')}</Eyebrow>
          <SplitReveal text={t('contact.title')} stagger={0.1} className="text-4xl md:text-7xl font-extrabold tracking-[-0.045em] text-white" />
          <Reveal delay={0.25}>
            <p className="mt-4 text-white/55 max-w-md leading-relaxed">{t('contact.subtitle')}</p>
            <Magnetic className="mt-7 inline-flex">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-black font-semibold"
              >
                <span className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.07] transition-colors" />
                <Download size={17} className="relative transition-transform duration-500 group-hover:translate-y-0.5" />
                <span className="relative">{t('hero.downloadCV')}</span>
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 gap-2.5">
          {items.map((item, i) => {
            const inner = (
              <>
                <span className="flex items-center justify-between text-white/45">
                  <span className="flex items-center gap-2 text-xs font-medium">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.href && <ArrowUpRight size={16} className="opacity-30 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-[opacity,transform] duration-500 rtl:-scale-x-100" />}
                </span>
                <span className="mt-3 block text-[15px] md:text-base font-semibold text-white break-all" dir={item.ltr ? 'ltr' : undefined}>
                  {item.value}
                </span>
              </>
            );
            const cls = 'group block rounded-2xl border border-white/10 p-4 md:p-5 transition-colors';
            return (
              <motion.div
                key={item.label}
                initial={{ clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 24 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0 }}
                viewport={{ once: true, margin: '-40px 0px' }}
                transition={{ duration: 0.95, ease: CUT, delay: 0.1 + i * 0.08 }}
              >
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`${cls} hover:border-white/30 hover:bg-white/[0.04]`}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
