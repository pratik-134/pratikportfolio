'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Preloader.module.scss';
import { PERSONAL_INFO } from '@/data/resume';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const isCompletedRef = useRef(false);

  useEffect(() => {
    // Check session storage
    const hasSeen = sessionStorage.getItem('pratik_folio_preloader');
    if (hasSeen) {
      setIsVisible(false);
      onComplete();
      return;
    }

    const container = containerRef.current;
    const nameEl = nameRef.current;
    const counterEl = counterRef.current;
    const progressEl = progressFillRef.current;

    if (!container || !nameEl || !counterEl || !progressEl) return;

    const counterObj = { val: 0 };

    const completePreloader = () => {
      if (isCompletedRef.current) return;
      isCompletedRef.current = true;
      sessionStorage.setItem('pratik_folio_preloader', 'true');

      gsap.to(container, {
        yPercent: -100,
        duration: 0.85,
        ease: 'expo.inOut',
        onComplete: () => {
          setIsVisible(false);
          onComplete();
        },
      });
    };

    const tl = gsap.timeline({
      onComplete: completePreloader,
    });

    // Name reveal
    tl.to(
      nameEl,
      {
        y: 0,
        duration: 0.9,
        ease: 'power4.out',
      },
      0.1
    );

    // Number counter animation
    tl.to(
      counterObj,
      {
        val: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => {
          const current = Math.floor(counterObj.val);
          const formatted = current < 10 ? `0${current}` : `${current}`;
          counterEl.textContent = formatted;
          progressEl.style.width = `${current}%`;
        },
      },
      0.1
    );

    // Allow user to click anywhere or press Escape to skip
    const handleSkip = () => {
      tl.kill();
      completePreloader();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      tl.kill();
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className={styles.preloader}
      onClick={() => {
        if (!isCompletedRef.current) {
          isCompletedRef.current = true;
          sessionStorage.setItem('pratik_folio_preloader', 'true');
          gsap.to(containerRef.current, {
            yPercent: -100,
            duration: 0.6,
            ease: 'expo.inOut',
            onComplete: () => {
              setIsVisible(false);
              onComplete();
            },
          });
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Loading"
    >
      <div className={styles.topBar}>
        <span className={styles.metaLabel}>00 / EDITION 2026 — FOLIO</span>
        <button
          type="button"
          className={styles.skipHint}
          aria-label="Skip introduction animation"
        >
          [ CLICK OR ESC TO SKIP ]
        </button>
      </div>

      <div className={styles.centerContent}>
        <div className={styles.nameWrap}>
          <h1 ref={nameRef} className={styles.name}>
            {PERSONAL_INFO.name}
          </h1>
        </div>
        <p className={styles.role}>
          {PERSONAL_INFO.title} — {PERSONAL_INFO.location}
        </p>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.counterWrap}>
          <span ref={counterRef} className={styles.counter}>
            00
          </span>
          <span className={styles.counterPercent}>%</span>
        </div>
        <span className={styles.metaLabel}>INITIALIZING EXPERIENCE</span>
      </div>

      <div className={styles.progressBar} aria-hidden="true">
        <div ref={progressFillRef} className={styles.progressFill} />
      </div>
    </div>
  );
}
