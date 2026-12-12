import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FaLinkedinIn, FaInstagram, FaTiktok, FaFacebookF, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { Wordmark } from './Mark';

const socials = [
  { name: 'LinkedIn', Icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/abdalrhman-ahmed-1a476031b' },
  { name: 'WhatsApp', Icon: FaWhatsapp, href: 'https://wa.me/201020891466' },
  { name: 'Instagram', Icon: FaInstagram, href: 'https://www.instagram.com/abdalrhman_edits' },
  { name: 'TikTok', Icon: FaTiktok, href: 'https://www.tiktok.com/@abdalrhmanahmed179' },
  { name: 'YouTube', Icon: FaYoutube, href: 'https://www.youtube.com/@abdalrhman_ahmed1' },
  { name: 'Facebook', Icon: FaFacebookF, href: 'https://www.facebook.com/abdalrhman.ahmed.764426' },
];

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] py-10 md:py-14">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <a href="#home" className="text-2xl md:text-3xl text-white">
            <Wordmark />
          </a>
          <p className="mt-3 text-sm text-white/50 max-w-sm leading-relaxed">{t('footer.desc')}</p>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex gap-2">
            {socials.map(({ name, Icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-10 h-10 rounded-full border border-white/10 text-white/60 flex items-center justify-center hover:bg-white hover:text-black hover:border-white transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
          <p className="text-xs text-white/35">{t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
