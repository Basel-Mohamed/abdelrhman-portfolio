import React from 'react';
import { Outlet } from 'react-router';
import { MotionConfig } from 'motion/react';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useLanguage } from './context/LanguageContext';

const Layout = () => {
  const { language } = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
    <div
      className="min-h-screen bg-[#0B0B0B] text-white antialiased selection:bg-white selection:text-black"
      style={{
        fontFamily:
          language === 'ar'
            ? "'IBM Plex Sans Arabic', 'Geist', sans-serif"
            : "'Geist', 'IBM Plex Sans Arabic', sans-serif",
      }}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <Intro />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
    </MotionConfig>
  );
};

export default Layout;
