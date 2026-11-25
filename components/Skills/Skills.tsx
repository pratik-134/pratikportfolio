'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './Skills.module.scss';
import { SKILL_CATEGORIES, MARQUEE_TECH, EDUCATION } from '@/data/resume';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Skills() {
  const containerRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Staggered category cards entrance
      if (!prefersReduced) {
        cardRefs.current.forEach((card) => {
          if (!card) return;
          gsap.fromTo(
            card,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      }

      // 2. Continuous Marquee timeline
      if (marqueeTrackRef.current) {
        if (prefersReduced) {
          gsap.set(marqueeTrackRef.current, { xPercent: 0 });
          return;
        }

        const tl = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 35,
          ease: 'none',
        });

        const wrapper = marqueeTrackRef.current.parentElement;
        if (wrapper) {
          const onMouseEnter = () => {
            gsap.to(tl, { timeScale: 0.25, duration: 0.5 });
          };
          const onMouseLeave = () => {
            gsap.to(tl, { timeScale: 1, duration: 0.5 });
          };

          wrapper.addEventListener('mouseenter', onMouseEnter);
          wrapper.addEventListener('mouseleave', onMouseLeave);

          return () => {
            wrapper.removeEventListener('mouseenter', onMouseEnter);
            wrapper.removeEventListener('mouseleave', onMouseLeave);
            tl.kill();
          };
        }
      }
    },
    { scope: containerRef }
  );

  // Duplicate tech list for infinite seamless marquee loop
  const repeatedMarquee = [...MARQUEE_TECH, ...MARQUEE_TECH];

  return (
    <section
      ref={containerRef}
      id="skills"
      className={styles.skillsSection}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionIndex}>04 / TECHNICAL REPERTOIRE</span>
          <h2 id="skills-heading" className={styles.sectionHeading}>
            Capabilities & Stack
          </h2>
        </div>

        <div className={styles.categoriesGrid}>
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.title}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={styles.categoryCard}
            >
              <h3 className={styles.categoryTitle}>{cat.title}</h3>
              <ul className={styles.skillList}>
                {cat.skills.map((skill) => (
                  <li key={skill} className={styles.skillItem}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Banner */}
      <div
        className={styles.marqueeWrapper}
        aria-label="Scrolling technology ticker"
      >
        <div ref={marqueeTrackRef} className={styles.marqueeTrack}>
          {repeatedMarquee.map((item, index) => (
            <span key={`${item}-${index}`} className={styles.marqueeItem}>
              <span>{item}</span>
              <span className={styles.marqueeSeparator} aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Education Compact Line */}
      <div className="container">
        <div className={styles.educationRow} id="education">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span className={styles.educationTag}>EDUCATION</span>
            <span className={styles.educationDegree}>
              {EDUCATION.degree}
            </span>
          </div>
          <div className={styles.educationMeta}>
            {EDUCATION.institution}, {EDUCATION.location} ({EDUCATION.period})
          </div>
        </div>
      </div>
    </section>
  );
}
