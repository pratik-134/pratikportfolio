'use client';

import React, { useState, useCallback } from 'react';
import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Experience from '@/components/Experience/Experience';
import Projects from '@/components/Projects/Projects';
import Skills from '@/components/Skills/Skills';
import Contact from '@/components/Contact/Contact';
import Preloader from '@/components/Preloader/Preloader';
import SmoothScroll from '@/components/SmoothScroll/SmoothScroll';
import CustomCursor from '@/components/CustomCursor/CustomCursor';

export default function Home() {
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloaderDone(true);
  }, []);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      <Header />
      <main id="main">
        <Hero ready={isPreloaderDone} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
