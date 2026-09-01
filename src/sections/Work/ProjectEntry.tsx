/**
 * sections/Work/ProjectEntry.tsx
 *
 * Phase 3 — Cinematic Project Reveal & Exhibition Scene
 *
 * Implements:
 * 1. Staggered sequence: Metadata → Masked Title → Visual Plate → Description → Footer
 * 2. Subtle internal visual parallax (±18px)
 * 3. Soft exit recession as next project approaches (depth continuity)
 * 4. Desktop-only tactile hover response (scale 1.015, ±3px cursor tilt)
 * 5. Full mobile & reduced-motion handling
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '../../types';
import { ProjectPreview } from './ProjectPreview';
import { EASINGS, MOTION_CONFIG } from '../../motion';
import styles from './Work.module.css';

gsap.registerPlugin(ScrollTrigger);

interface ProjectEntryProps {
  project: Project;
  reducedMotion?: boolean;
}

export function ProjectEntry({ project, reducedMotion = false }: ProjectEntryProps) {
  const entryRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const previewWrapRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const entry = entryRef.current;
    if (!entry) return;

    if (reducedMotion) {
      // Instant readable state for reduced motion
      gsap.set(
        [
          headerRef.current,
          titleRef.current?.querySelectorAll(`.${styles.titleLineInner}`),
          previewWrapRef.current,
          leadRef.current,
          footerRef.current,
        ],
        { opacity: 1, x: 0, y: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;
      const titleLines = titleRef.current?.querySelectorAll(`.${styles.titleLineInner}`);

      // ── 1. INITIAL OFF-STAGE STATE ──────────────────────────
      gsap.set(headerRef.current, { opacity: 0, y: 18 });
      if (titleLines) {
        gsap.set(titleLines, { opacity: 0, yPercent: 105 });
      }
      gsap.set(leadRef.current, { opacity: 0, y: 16 });

      // Project-specific initial scale calibration
      const initialScale = project.status === 'Featured' ? 0.94 : 0.93;
      gsap.set(previewWrapRef.current, {
        opacity: 0,
        y: isMobile ? 20 : 30,
        scale: initialScale,
      });
      gsap.set(footerRef.current, { opacity: 0, y: 18 });

      // ── 2. STAGGERED ENTRANCE TIMELINE (Plays once on entry) ─
      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: entry,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: EASINGS.editorialOut },
      });

      // Step 1: Metadata / shot header (0.00s)
      revealTl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.00);

      // Step 2: Masked Title reveal (0.08s)
      if (titleLines) {
        revealTl.to(titleLines, { opacity: 1, yPercent: 0, duration: 0.9 }, 0.08);
      }

      // Step 3: Project Visual Plate enters (0.16s)
      revealTl.to(
        previewWrapRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: project.status === 'Featured' ? 1.2 : 1.1,
        },
        0.16
      );

      // Step 4: Description (0.28s)
      revealTl.to(leadRef.current, { opacity: 1, y: 0, duration: 0.85 }, 0.28);

      // Step 5: Footer & deliverables (0.38s)
      revealTl.to(footerRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.38);

      // ── 3. INTERNAL VISUAL PARALLAX & EXIT RECESSION ─────────
      if (!isMobile) {
        // Subtle vertical parallax on visual plate
        gsap.fromTo(
          previewWrapRef.current,
          { y: 16 },
          {
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: entry,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );

        // Soft exit recession as next project approaches
        gsap.to(entry, {
          opacity: 0.92,
          scale: 0.985,
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: entry,
            start: 'bottom 85%',
            end: 'bottom 15%',
            scrub: 0.6,
          },
        });
      }
    }, entry);

    return () => ctx.revert();
  }, [project, reducedMotion]);

  // Desktop subtle mouse tilt on visual preview (±3px)
  useEffect(() => {
    const el = previewWrapRef.current;
    if (!el || reducedMotion) return;

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: EASINGS.editorialOut });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: EASINGS.editorialOut });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Subtle ±3px max displacement
      const offsetX = ((e.clientX - centerX) / (rect.width / 2)) * 3.5;
      const offsetY = ((e.clientY - centerY) / (rect.height / 2)) * 3.5;

      xTo(offsetX);
      yTo(offsetY);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [reducedMotion]);

  const shotIdMap: Record<string, string> = {
    dun: 'shot-dunowen',
    bec: 'shot-bechtel',
    pen: 'shot-pentagram',
    ama: 'shot-aman',
    har: 'shot-harper',
    til: 'shot-studiotilt',
    xpo: 'shot-xpluso',
    civ: 'shot-civilisation',
    per: 'shot-perspect',
    zer: 'shot-zeris',
  };

  const shotLabelMap: Record<string, string> = {
    dun: 'FEATURED WORK // 01 HERITAGE HOSPITALITY',
    bec: 'FEATURED WORK // 02 MEGA-INFRASTRUCTURE',
    pen: 'FEATURED WORK // 03 DESIGN CONSULTANCY',
    ama: 'FEATURED WORK // 04 LUXURY SANCTUARY',
    har: 'FEATURED WORK // 05 GENERAL CONTRACTING',
    til: 'FEATURED WORK // 06 ARCHITECTURE & INTERIORS',
    xpo: 'FEATURED WORK // 07 SPATIAL DESIGN & RETAIL',
    civ: 'IN PROGRESS // 01 ADVISORY DOSSIER',
    per: 'IN PROGRESS // 02 SPATIAL ARCHIVE',
    zer: 'IN PROGRESS // 03 PLATFORM ENGINE',
  };

  const key = project.atmosphere || 'dun';

  return (
    <article
      ref={entryRef}
      id={shotIdMap[key] || `shot-${project.number}`}
      className={`shot-container ${styles.projectShot} ${styles[`shotAtmosphere_${project.atmosphere}`] || ''}`}
      aria-label={`${project.status || 'Project'} ${project.number}: ${project.title}`}
    >
      <div className={styles.inner}>
        {/* Shot Header Bar */}
        <div ref={headerRef} className={styles.shotHeader}>
          <div className={styles.shotMetaLeft}>
            <span className={styles.shotBadge}>{shotLabelMap[key] || `${project.number} // ${project.category}`}</span>
            <span className={styles.projectCategory}>{project.category}</span>
          </div>
          <span className={styles.projectYear}>{project.year} // {project.client}</span>
        </div>

        {/* Project Title & Lead */}
        <div className={styles.projectTitleRow}>
          <h3 ref={titleRef} className={styles.projectTitle}>
            <span className={styles.titleMask}>
              <span className={styles.titleLineInner}>
                <span className={styles.titleNum}>{project.number}</span>
                <a
                  href={project.url}
                  className={styles.titleLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.title}
                  <span className={styles.titleArrow}>↗</span>
                </a>
              </span>
            </span>
          </h3>
          <p ref={leadRef} className={styles.projectLead}>{project.description}</p>
        </div>

        {/* Dominant Visual Preview Card */}
        <div ref={previewWrapRef} className={styles.previewWrapper}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.previewExternalLink}
            aria-label={`Open live project for ${project.title}`}
          >
            <ProjectPreview project={project} />
          </a>
        </div>

        {/* Metadata, Deliverables & Outcomes Footer */}
        <div ref={footerRef} className={styles.projectFooter}>
          {/* Key Deliverables / Fact Matrix */}
          {project.metrics && (
            <div className={styles.metricsGrid}>
              {project.metrics.map((metric) => (
                <div key={metric.label} className={styles.metricItem}>
                  <strong className={styles.metricVal}>{metric.value}</strong>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Outcome & Role */}
          <div className={styles.outcomeBlock}>
            <div className={styles.outcomeCol}>
              <span className={styles.footerLabel}>ROLE</span>
              <span className={styles.footerValue}>{project.role}</span>
            </div>
            <div className={styles.outcomeCol}>
              <span className={styles.footerLabel}>DELIVERY & SCOPE</span>
              <p className={styles.outcomeText}>{project.outcome}</p>
            </div>
          </div>

          {/* Direct Launch Button */}
          <div className={styles.launchBlock}>
            <a
              href={project.url}
              className={styles.launchBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Explore Live Platform</span>
              <span className={styles.btnArrow}>↗</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
