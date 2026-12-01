'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './About.module.scss';
import { PERSONAL_INFO, METRICS } from '@/data/resume';
import { splitWords } from '@/lib/splitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const metricsGridRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Word scrub animation on paragraph
      if (paragraphRef.current) {
        const split = splitWords(paragraphRef.current);
        const words = split.elements;

        if (prefersReduced) {
          gsap.set(words, { opacity: 1 });
        } else {
          gsap.fromTo(
            words,
            { opacity: 0.2 },
            {
              opacity: 1,
              stagger: 0.05,
              ease: 'none',
              scrollTrigger: {
                trigger: paragraphRef.current,
                start: 'top 75%',
                end: 'bottom 45%',
                scrub: 0.8,
              },
            }
          );
        }
      }

      // 2. Count-up animation for metric numbers
      if (metricsGridRef.current) {
        METRICS.forEach((metric, index) => {
          const el = counterRefs.current[index];
          if (!el) return;

          if (prefersReduced) {
            el.innerText = metric.value.toLocaleString();
            return;
          }

          const counterObj = { val: 0 };

          gsap.to(counterObj, {
            val: metric.value,
            duration: 1.8,
            ease: 'power3.out',
            snap: { val: 1 },
            scrollTrigger: {
              trigger: metricsGridRef.current,
              start: 'top 82%',
              once: true,
            },
            onUpdate: () => {
              el.innerText = Math.round(counterObj.val).toLocaleString();
            },
          });
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="about"
      className={styles.about}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sectionIndex}>01 / ABOUT</span>
          <h2 id="about-heading" className={styles.sectionHeading}>
            Engineering Philosophy
          </h2>
        </div>

        <div className={styles.layout}>
          <div className={styles.summaryCol}>
            <span className={styles.leadLabel}>PROFILE SUMMARY</span>
            <p ref={paragraphRef} className={styles.summaryText}>
              {PERSONAL_INFO.summary}
            </p>

            <div className={styles.editorialCallout}>
              <p className={styles.calloutText}>
                SPECIALIZATION: Component architecture, SSR/SSG rendering pipelines,
                Redux-Saga & React Query state management, Jest & React Testing Library,
                WCAG accessibility, and Lighthouse 90+ Core Web Vitals tuning.
              </p>
            </div>
          </div>

          <div className={styles.metricsCol}>
            <div className={styles.metricsHeader}>
              <span>SYSTEM METRICS & PRODUCTION REACH</span>
            </div>

            <div ref={metricsGridRef} className={styles.metricsGrid}>
              {METRICS.map((item, index) => (
                <div
                  key={item.id}
                  className={`${styles.metricCell} ${
                    item.id === 'years' ? styles['metricCell--featured'] : ''
                  }`}
                >
                  <div className={styles.metricValueWrap}>
                    {item.prefix && (
                      <span className={styles.metricPrefix}>{item.prefix}</span>
                    )}
                    <span
                      ref={(el) => {
                        counterRefs.current[index] = el;
                      }}
                      className={styles.metricNumber}
                    >
                      {item.value}
                    </span>
                    {item.suffix && (
                      <span className={styles.metricSuffix}>{item.suffix}</span>
                    )}
                  </div>
                  <h3 className={styles.metricLabel}>{item.label}</h3>
                  <div className={styles.metricSublabel}>{item.sublabel}</div>
                  <p className={styles.metricContext}>{item.context}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
