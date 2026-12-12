import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Experience from './components/Experience';
import Brands from './components/Brands';
import Contact from './components/Contact';

const Home = () => {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Work />
      <Brands />
      <Experience />
      <About />
      <Contact />
    </main>
  );
};

export default Home;
