'use client';

import React, { useEffect, useState, useRef } from 'react';
import styles from './Header.module.scss';
import { PERSONAL_INFO } from '@/data/resume';

export default function Header() {
  const [time, setTime] = useState<string>('--:--:--');
  const [isHidden, setIsHidden] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const lastScrollY = useRef(0);

  // Live Indore (IST) clock
  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setTime(formatter.format(new Date()));
      } catch {
        // Fallback
        const d = new Date();
        setTime(d.toLocaleTimeString());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > 150 && currentScrollY > lastScrollY.current + 8) {
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY.current - 8) {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const elem = document.querySelector(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`${styles.header} ${isHidden ? styles.isHidden : ''} ${
        isScrolled ? styles.isScrolled : ''
      }`}
      role="banner"
    >
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          onClick={(e) => handleScrollTo(e, '#top')}
          aria-label={`${PERSONAL_INFO.name} — Scroll to top`}
        >
          <span className={styles.brandDot} aria-hidden="true" />
          <span>{PERSONAL_INFO.name}</span>
        </a>

        <nav className={styles.nav} aria-label="Main Navigation">
          <a
            href="#about"
            className={styles.navLink}
            onClick={(e) => handleScrollTo(e, '#about')}
          >
            01 / About
          </a>
          <a
            href="#experience"
            className={styles.navLink}
            onClick={(e) => handleScrollTo(e, '#experience')}
          >
            02 / Experience
          </a>
          <a
            href="#projects"
            className={styles.navLink}
            onClick={(e) => handleScrollTo(e, '#projects')}
          >
            03 / Work
          </a>
          <a
            href="#skills"
            className={styles.navLink}
            onClick={(e) => handleScrollTo(e, '#skills')}
          >
            04 / Skills
          </a>
          <a
            href="#contact"
            className={styles.navLink}
            onClick={(e) => handleScrollTo(e, '#contact')}
          >
            05 / Contact
          </a>
        </nav>

        <div className={styles.meta}>
          <div className={styles.clock} title="Current time in Indore, India (IST)">
            <span className={styles.clockPulse} aria-hidden="true" />
            <span className={styles.clockCity}>Indore [IST]</span>
            <time dateTime={time} aria-live="off">
              {time}
            </time>
          </div>
        </div>
      </div>
    </header>
  );
}
