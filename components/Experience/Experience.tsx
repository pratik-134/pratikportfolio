'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './Experience.module.scss';
import { EXPERIENCES } from '@/data/resume';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        dividerRefs.current.forEach((el) => {
          if (el) el.style.transform = 'scaleX(1)';
        });
        rowRefs.current.forEach((el) => {
          if (el) gsap.set(el, { opacity: 1, y: 0 });
        });
        return;
      }

      // Hairline draw-in
      dividerRefs.current.forEach((divider) => {
        if (!divider) return;
        gsap.fromTo(
          divider,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: divider,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // Rows reveal
      rowRefs.current.forEach((row) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="experience"
      className={styles.experience}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionIndex}>02 / EXPERIENCE</span>
          <h2 id="experience-heading" className={styles.sectionHeading}>
            Professional Chronology
          </h2>
        </div>

        <div className={styles.list}>
          {EXPERIENCES.map((item, index) => (
            <div
              key={item.index}
              ref={(el) => {
                rowRefs.current[index] = el;
              }}
              className={styles.row}
            >
              <div
                ref={(el) => {
                  dividerRefs.current[index] = el;
                }}
                className={styles.rowDivider}
                aria-hidden="true"
              />

              <div className={styles.rowGrid}>
                <div className={styles.leftMeta}>
                  <span className={styles.indexNum}>{item.index}</span>
                  <div className={styles.period}>{item.period}</div>
                  <div className={styles.location}>{item.location}</div>
                </div>

                <div className={styles.mainContent}>
                  <div className={styles.roleBlock}>
                    <h3 className={styles.roleTitle}>{item.role}</h3>
                    <div className={styles.companyTag}>{'// '}{item.company}</div>
                  </div>

                  <ul className={styles.bulletList}>
                    {item.bullets.map((bullet, bIndex) => (
                      <li key={bIndex} className={styles.bulletItem}>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
