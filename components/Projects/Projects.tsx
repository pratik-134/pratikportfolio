'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import styles from './Projects.module.scss';
import { PROJECTS } from '@/data/resume';
import ProjectDiagram from './ProjectDiagrams';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const activeLabelRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop layout with pinned horizontal scroll
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const track = trackRef.current;
          const section = sectionRef.current;
          if (!track || !section) return;

          const totalDistance = () => track.scrollWidth - window.innerWidth;

          const scrollTween = gsap.to(track, {
            x: () => -totalDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              pin: true,
              scrub: 1,
              start: 'top top',
              end: () => `+=${totalDistance()}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const progress = self.progress;
                if (progressFillRef.current) {
                  progressFillRef.current.style.transform = `scaleX(${Math.max(
                    0.25,
                    progress
                  )})`;
                }

                const index = Math.min(
                  PROJECTS.length,
                  Math.floor(progress * PROJECTS.length) + 1
                );
                const formatted = `0${index}`;
                if (activeLabelRef.current) {
                  activeLabelRef.current.textContent = `${formatted} / 0${PROJECTS.length}`;
                }
              },
            },
          });

          return () => {
            scrollTween.kill();
          };
        }
      );

      // Mobile or reduced motion layout: vertical stack with gentle entrance fades
      mm.add(
        '(max-width: 1023px), (prefers-reduced-motion: reduce)',
        () => {
          const panels = gsap.utils.toArray<HTMLElement>(
            `.${styles.projectPanel}`
          );

          panels.forEach((panel) => {
            gsap.fromTo(
              panel,
              { opacity: 0.2, y: 20 },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: panel,
                  start: 'top 85%',
                  once: true,
                },
              }
            );
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={styles.projectsSection}
      aria-labelledby="projects-heading"
    >
      <div className={styles.topBar}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <span className={styles.sectionIndex}>03 / SELECTED WORK</span>
          <h2 id="projects-heading" style={{ display: 'none' }}>
            Selected Projects
          </h2>
          <div className={styles.activeIndicator}>
            <span ref={activeLabelRef} className={styles.counterLabel}>
              01 / 0{PROJECTS.length}
            </span>
            <div className={styles.progressBarContainer} aria-hidden="true">
              <div ref={progressFillRef} className={styles.progressBarFill} />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.trackContainer}>
        <div ref={trackRef} className={styles.track}>
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={styles.projectPanel}
              aria-label={`Project: ${project.title}`}
            >
              <div className="container">
                <div className={styles.panelGrid}>
                  <div className={styles.projectInfo}>
                    <div className={styles.headerMeta}>
                      <span className={styles.indexBig}>{project.index}</span>
                      <span className={styles.projectCategory}>
                        {project.subtitle}
                      </span>
                    </div>

                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.projectDesc}>{project.description}</p>

                    <div className={styles.stackWrap}>
                      {project.stack.map((item) => (
                        <span key={item} className={styles.stackTag}>
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className={styles.highlightsBlock}>
                      {project.highlights.slice(0, 3).map((hl, hlIdx) => (
                        <p key={hlIdx} className={styles.highlightItem}>
                          — {hl}
                        </p>
                      ))}
                    </div>

                    <div className={styles.resultBadge}>
                      <span className={styles.resultDot} aria-hidden="true" />
                      <span>{project.result}</span>
                    </div>
                  </div>

                  <div className={styles.visualCol}>
                    <ProjectDiagram type={project.diagramType} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
