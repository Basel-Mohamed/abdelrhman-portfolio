import React from 'react';
import { Outlet } from 'react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useLanguage } from './context/LanguageContext';

const Layout = () => {
  const { language } = useLanguage();

  return (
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
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Layout;
