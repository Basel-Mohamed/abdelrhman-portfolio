import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Simple dictionary for translations
const translations: Record<string, Record<Language, string>> = {
  // Navbar
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.about': { en: 'About', ar: 'من أنا' },
  'nav.work': { en: 'Work', ar: 'أعمالي' },
  'nav.experience': { en: 'Experience', ar: 'الخبرة' },
  'nav.brands': { en: 'Brands', ar: 'البراندات' },
  'nav.contact': { en: 'Contact', ar: 'تواصل' },
  'nav.cta': { en: 'Hire me', ar: 'تواصل معي' },
  'nav.switch': { en: 'العربية', ar: 'English' },

  // Hero
  'hero.name': { en: 'Abdalrhman Ahmed', ar: 'عبد الرحمن أحمد' },
  'hero.role': { en: 'Video Editor, Motion Designer and AI Video Creator. Cairo, Egypt', ar: 'مونتير فيديو ومصمم موشن جرافيك وصانع فيديو بالذكاء الاصطناعي. القاهرة، مصر' },
  'hero.mainHeadline': { en: 'One creator for the whole brand video.', ar: 'فيديو البراند كامل، من شخص واحد.' },
  'hero.subHeadline': { en: 'Editing, motion graphics and AI video production for brands across 30+ industries, from billboards to reels.', ar: 'مونتاج وموشن جرافيك وإنتاج فيديو بالذكاء الاصطناعي لعلامات تجارية في أكثر من 30 مجالاً، من اللوحات الإعلانية إلى الريلز.' },
  'hero.skill1': { en: 'Edit', ar: 'مونتاج' },
  'hero.skill1.full': { en: 'Video Editing', ar: 'مونتاج الفيديو' },
  'hero.skill1.desc': { en: 'Commercials, reels, podcasts', ar: 'إعلانات وريلز وبودكاست' },
  'hero.skill2': { en: 'Animate', ar: 'موشن' },
  'hero.skill2.full': { en: 'Motion Graphics', ar: 'موشن جرافيك' },
  'hero.skill2.desc': { en: 'After Effects, explainers', ar: 'After Effects وفيديوهات شرح' },
  'hero.skill3': { en: 'Generate', ar: 'ذكاء اصطناعي' },
  'hero.skill3.full': { en: 'AI Video Production', ar: 'إنتاج فيديو بالذكاء الاصطناعي' },
  'hero.skill3.desc': { en: 'Seedance, Kling, Veo', ar: 'Seedance وKling وVeo' },
  'hero.cta.portfolio': { en: 'Watch my work', ar: 'شاهد أعمالي' },
  'hero.downloadCV': { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  'hero.stats.projects': { en: 'Projects', ar: 'مشروع' },
  'hero.stats.industries': { en: 'Industries', ar: 'مجال' },
  'hero.stats.atl': { en: 'to Social', ar: 'إلى السوشيال' },

  // About
  'about.eyebrow': { en: 'About', ar: 'من أنا' },
  'about.title': { en: 'Editor first. Thinks like an advertiser.', ar: 'مونتير في الأساس، ويفكر بعقلية معلن.' },
  'about.p1': {
    en: "I’m Abdalrhman, a Video Editor, Motion Graphics Designer and AI Video Creator. I take brand videos from supplied footage or a single reference all the way to final delivery.",
    ar: "أنا عبد الرحمن، مونتير فيديو ومصمم موشن جرافيك وصانع فيديو بالذكاء الاصطناعي. أتولى فيديو البراند من المادة المصورة أو من مرجع واحد حتى التسليم النهائي.",
  },
  'about.p2': {
    en: "Because I combine all three disciplines, one person can edit the commercial, animate the graphics and generate the shots that were never filmed, then adapt it all from billboards and LED screens to reels.",
    ar: "لأنني أجمع بين التخصصات الثلاثة، يمكن لشخص واحد أن يقوم بمونتاج الإعلان وتحريك الجرافيك وتوليد اللقطات التي لم تُصوَّر، ثم تكييف كل ذلك من اللوحات الإعلانية وشاشات LED إلى الريلز.",
  },
  'about.p3': {
    en: "I’ve worked on projects for brands including MG, Mitsubishi, Jaecoo, Bank ABC, Bajaj, German Saudi Hospital and Farben.",
    ar: "عملت على مشاريع لعلامات تجارية منها MG وMitsubishi وJaecoo وBank ABC وBajaj والمستشفى السعودي الألماني وFarben.",
  },
  'about.tools': { en: 'Tools', ar: 'الأدوات' },
  'about.edu': { en: 'Education', ar: 'التعليم' },
  'about.edu.value': { en: 'B.A. Mass Communication, Advertising, Ain Shams University (2027)', ar: 'بكالوريوس الإعلام، قسم الإعلان، جامعة عين شمس (2027)' },

  // Work
  'work.eyebrow': { en: 'Selected Work', ar: 'أعمال مختارة' },
  'work.title': { en: 'Recent projects', ar: 'من أحدث أعمالي' },
  'work.subtitle': { en: 'Commercials, motion graphics and AI videos. Tap any project to watch it.', ar: 'إعلانات وموشن جرافيك وفيديوهات بالذكاء الاصطناعي. اضغط على أي مشروع لمشاهدته.' },
  'work.filter.all': { en: 'All', ar: 'الكل' },
  'work.filter.edit': { en: 'Editing', ar: 'مونتاج' },
  'work.filter.motion': { en: 'Motion', ar: 'موشن' },
  'work.filter.ai': { en: 'AI Video', ar: 'ذكاء اصطناعي' },
  'work.more': { en: 'More work on Google Drive', ar: 'أعمال أكثر على Google Drive' },

  // Experience
  'exp.eyebrow': { en: 'Experience', ar: 'الخبرة' },
  'exp.title': { en: 'Where I’ve worked', ar: 'أين عملت' },
  'exp.now': { en: 'Now', ar: 'حالياً' },
  'exp.role1': { en: 'Video Editor', ar: 'مونتير فيديو' },
  'exp.company1': { en: 'MarkUP', ar: 'MarkUP' },
  'exp.date1': { en: 'Dec 2024 to Feb 2026', ar: 'ديسمبر 2024 إلى فبراير 2026' },
  'exp.b1a': { en: 'Social-first edits for restaurant and food brands', ar: 'مونتاج محتوى سوشيال لعلامات المطاعم والأغذية' },
  'exp.b1b': { en: 'Pacing and structure built for each platform format', ar: 'إيقاع وبناء مناسب لكل منصة' },
  'exp.role2': { en: 'Video Editor & AI Video Creator', ar: 'مونتير وصانع فيديو بالذكاء الاصطناعي' },
  'exp.company2': { en: 'Brandizer', ar: 'Brandizer' },
  'exp.date2': { en: 'Mar 2026 to Sep 2026', ar: 'مارس 2026 إلى سبتمبر 2026' },
  'exp.b2a': { en: 'Podcast editing and AI-generated video for brand clients', ar: 'مونتاج بودكاست وفيديوهات مولدة بالذكاء الاصطناعي للعملاء' },
  'exp.b2b': { en: 'Combined editing and AI production for digital platforms', ar: 'دمج المونتاج والإنتاج بالذكاء الاصطناعي للمنصات الرقمية' },
  'exp.role3': { en: 'Video Editor & Motion Graphics Designer', ar: 'مونتير ومصمم موشن جرافيك' },
  'exp.company3': { en: 'AMC United, Freelance', ar: 'AMC United، عمل حر' },
  'exp.date3': { en: 'Feb 2026 to now', ar: 'فبراير 2026 حتى الآن' },
  'exp.b3a': { en: 'Editing and motion graphics from supplied footage to final delivery', ar: 'مونتاج وموشن جرافيك من المادة المصورة حتى التسليم' },
  'exp.b3b': { en: 'AI tools to solve filming limitations', ar: 'استخدام الذكاء الاصطناعي لحل قيود التصوير' },
  'exp.role4': { en: 'Video Editor & AI Video Creator', ar: 'مونتير وصانع فيديو بالذكاء الاصطناعي' },
  'exp.company4': { en: 'Fornax World', ar: 'Fornax World' },
  'exp.date4': { en: 'Nov 2026 to now', ar: 'نوفمبر 2026 حتى الآن' },
  'exp.b4a': { en: 'Commercial and AI video for automotive, banking and publishing brands', ar: 'فيديوهات إعلانية وبالذكاء الاصطناعي لعلامات السيارات والبنوك والنشر' },
  'exp.b4b': { en: 'ATL campaigns adapted for billboards and large LED screens', ar: 'حملات ATL مُكيّفة للوحات الإعلانية وشاشات LED الكبيرة' },

  // Brands
  'brands.eyebrow': { en: 'Trusted by', ar: 'شركاء النجاح' },
  'brands.title': { en: 'Brands I’ve worked with', ar: 'علامات تجارية عملت معها' },
  'brands.subtitle': { en: 'Video work across 30+ industries, including:', ar: 'أعمال فيديو في أكثر من 30 مجالاً، منها:' },
  'brands.sector1': { en: 'Automotive', ar: 'السيارات' },
  'brands.sector2': { en: 'Banking', ar: 'البنوك' },
  'brands.sector3': { en: 'Real Estate', ar: 'العقارات' },
  'brands.sector4': { en: 'Food & Restaurants', ar: 'الأغذية والمطاعم' },
  'brands.sector5': { en: 'Healthcare', ar: 'الرعاية الصحية' },
  'brands.sector6': { en: 'Construction', ar: 'المقاولات' },
  'brands.sector7': { en: 'Beauty', ar: 'التجميل' },
  'brands.sector8': { en: 'Publishing', ar: 'النشر' },
  'brands.sector9': { en: 'Sports', ar: 'الرياضة' },
  'brands.sector10': { en: 'Podcasts', ar: 'البودكاست' },

  // Contact
  'contact.eyebrow': { en: 'Contact', ar: 'تواصل' },
  'contact.title': { en: 'Let’s talk.', ar: 'لنتحدث.' },
  'contact.subtitle': { en: 'The fastest way to reach me is WhatsApp or email.', ar: 'أسرع طريقة للتواصل معي هي واتساب أو البريد الإلكتروني.' },
  'contact.email': { en: 'Email', ar: 'البريد الإلكتروني' },
  'contact.whatsapp': { en: 'WhatsApp', ar: 'واتساب' },
  'contact.linkedin': { en: 'LinkedIn', ar: 'لينكد إن' },
  'contact.location': { en: 'Based in', ar: 'المكان' },
  'contact.location.value': { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },

  // Footer
  'footer.desc': { en: 'One creator for the whole brand video. Edit, animate, generate.', ar: 'فيديو البراند كامل، من شخص واحد. مونتاج وموشن وذكاء اصطناعي.' },
  'footer.rights': { en: '© 2026 Abdalrhman Ahmed. All rights reserved.', ar: '© 2026 عبد الرحمن أحمد. جميع الحقوق محفوظة.' },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Set direction on language change
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
