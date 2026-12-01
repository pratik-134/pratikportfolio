'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import styles from './Hero.module.scss';
import { PERSONAL_INFO } from '@/data/resume';

interface HeroProps {
  ready?: boolean;
}

export default function Hero({ ready = true }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const sideMetaRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ready) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        gsap.set([line1Ref.current, line2Ref.current], { y: 0 });
        gsap.set([sideMetaRef.current, bottomRowRef.current], { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ delay: 0.15 });

      tl.to([line1Ref.current, line2Ref.current], {
        y: '0%',
        duration: 1.15,
        ease: 'power4.out',
        stagger: 0.12,
      })
        .fromTo(
          sideMetaRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          '-=0.7'
        )
        .fromTo(
          bottomRowRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          '-=0.5'
        );
    },
    { scope: containerRef, dependencies: [ready] }
  );

  return (
    <section
      ref={containerRef}
      id="top"
      className={styles.hero}
      aria-label="Introduction & Portfolio Overview"
    >
      <div className="container">
        <div className={styles.topRow}>
          <span className={styles.topLabel}>00 / EDITION 2026</span>
          <span className={styles.topMiddle}>
            REACT.JS / NEXT.JS FRONTEND ARCHITECTURE
          </span>
          <span className={styles.topRight}>INDORE, MP, INDIA</span>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.nameBlock}>
            <div className={styles.maskWrap}>
              <span ref={line1Ref} className={styles.titleLine}>
                PRATIK
              </span>
            </div>
            <div className={styles.maskWrap}>
              <span
                ref={line2Ref}
                className={`${styles.titleLine} ${styles.titleLineAccent}`}
              >
                KUMAWAT
              </span>
            </div>
          </div>

          <div ref={sideMetaRef} className={styles.sideMeta} style={{ opacity: 0 }}>
            <div className={styles.statusBadge}>
              <span className={styles.pulseDot} aria-hidden="true" />
              <span>{PERSONAL_INFO.status}</span>
            </div>

            <p className={styles.roleText}>
              <strong>{PERSONAL_INFO.title}</strong> with nearly 4 years of hands-on
              experience building high-performance, production web applications.
            </p>

            <div className={styles.metaList}>
              <div className={styles.metaItem}>
                <span className={styles.metaKey}>Experience</span>
                <span className={styles.metaVal}>Dec 2022 — Oct 2026</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaKey}>Focus</span>
                <span className={styles.metaVal}>SSR, State, Testing & Core Web Vitals</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaKey}>Location</span>
                <span className={styles.metaVal}>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div ref={bottomRowRef} className={styles.bottomRow} style={{ opacity: 0 }}>
          <a href="#about" className={styles.scrollCue}>
            <span className={styles.scrollLine} aria-hidden="true" />
            <span>[ SCROLL TO EXPLORE ]</span>
          </a>
          <span className={styles.editionTag}>
            PRINT-INSPIRED DIGITAL MONOGRAPH
          </span>
        </div>
      </div>
    </section>
  );
}
