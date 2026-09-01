/**
 * sections/Hero/FeaturedProjectRotator.tsx
 *
 * Cinematic Featured Work Rotator
 *
 * Automatically cycles through ONLY the projects classified as FEATURED / COMPLETED.
 * Features:
 *   - Configurable 4-second interval (FEATURED_ROTATION_INTERVAL = 4000)
 *   - Editorial GSAP content transition (fade/drift out -> fade/settle in)
 *   - Subtle accent progress bar indicating cycle state
 *   - Visibility-aware pausing (IntersectionObserver + document.visibilityState)
 *   - Desktop hover pause & tactile response
 *   - Prefers-reduced-motion static fallback
 *   - Single source of truth from portfolio.ts
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import type { Project } from '../../types';
import { FEATURED_PROJECTS } from '../../content/portfolio';
import { EASINGS, MOTION_CONFIG } from '../../motion';
import styles from './FeaturedProjectRotator.module.css';

export const FEATURED_ROTATION_INTERVAL = 4000;
export const FEATURED_ROTATION_INTERVAL_MOBILE = 5000;

interface FeaturedProjectRotatorProps {
  projects?: Project[];
  reducedMotion?: boolean;
}

export function FeaturedProjectRotator({
  projects = FEATURED_PROJECTS,
  reducedMotion = false,
}: FeaturedProjectRotatorProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const isTabActiveRef = useRef(true);

  const activeProjects = projects.length > 0 ? projects : FEATURED_PROJECTS;
  const currentProject = activeProjects[currentIndex % activeProjects.length];
  const isMultiProject = activeProjects.length > 1;

  // Extract clean domain from project URL
  const displayDomain = currentProject.url
    ? currentProject.url.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'featured-work.dev';

  // ── 1. TRANSITION SEQUENCE ─────────────────────────────────
  const advanceToNext = useCallback(() => {
    if (!isMultiProject || reducedMotion) return;

    const content = contentWrapRef.current;

    if (!content) {
      setCurrentIndex((prev) => (prev + 1) % activeProjects.length);
      return;
    }

    // Step 1: Outgoing content drifts up and fades
    gsap.to(content, {
      opacity: 0,
      y: -10,
      duration: 0.28,
      ease: 'power3.in',
      onComplete: () => {
        // Step 2: Swap project state
        setCurrentIndex((prev) => (prev + 1) % activeProjects.length);

        // Step 3: Incoming content enters from below and settles smoothly
        gsap.fromTo(
          content,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: EASINGS.editorialOut,
          }
        );
      },
    });
  }, [activeProjects.length, isMultiProject, reducedMotion]);

  // ── 2. ROTATION TIMER & PROGRESS LINE ──────────────────────
  const startProgressTimer = useCallback(() => {
    if (!isMultiProject || reducedMotion || !progressBarRef.current) return;

    if (progressTweenRef.current) {
      progressTweenRef.current.kill();
    }

    const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;
    const intervalMs = isMobile
      ? FEATURED_ROTATION_INTERVAL_MOBILE
      : FEATURED_ROTATION_INTERVAL;

    // Reset bar to 0
    gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: 'left center' });

    // Animate progress line over the interval
    progressTweenRef.current = gsap.to(progressBarRef.current, {
      scaleX: 1,
      duration: intervalMs / 1000,
      ease: 'none',
      onComplete: () => {
        advanceToNext();
      },
    });

    // Check if should immediately pause
    if (isHoveredRef.current || !isVisibleRef.current || !isTabActiveRef.current) {
      progressTweenRef.current.pause();
    }
  }, [advanceToNext, isMultiProject, reducedMotion]);

  // Reset timer whenever currentIndex changes
  useEffect(() => {
    if (reducedMotion || !isMultiProject) return;
    startProgressTimer();

    return () => {
      if (progressTweenRef.current) {
        progressTweenRef.current.kill();
      }
    };
  }, [currentIndex, isMultiProject, reducedMotion, startProgressTimer]);

  // ── 3. VISIBILITY OBSERVER (HERO & TAB) ─────────────────────
  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || !isMultiProject) return;

    // IntersectionObserver to detect Hero visibility
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting && entry.intersectionRatio > 0.15;
        isVisibleRef.current = isVisible;

        if (progressTweenRef.current) {
          if (isVisible && !isHoveredRef.current && isTabActiveRef.current) {
            progressTweenRef.current.resume();
          } else {
            progressTweenRef.current.pause();
          }
        }
      },
      { threshold: [0, 0.15, 0.5, 1] }
    );

    observer.observe(el);

    // Tab visibility handling
    const handleVisibilityChange = () => {
      const isTabActive = document.visibilityState === 'visible';
      isTabActiveRef.current = isTabActive;

      if (progressTweenRef.current) {
        if (isTabActive && isVisibleRef.current && !isHoveredRef.current) {
          progressTweenRef.current.resume();
        } else {
          progressTweenRef.current.pause();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isMultiProject, reducedMotion]);

  // ── 4. DESKTOP HOVER PAUSE & TACTILE RESPONSE ──────────────
  const handleMouseEnter = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    isHoveredRef.current = true;
    if (progressTweenRef.current) {
      progressTweenRef.current.pause();
    }
  };

  const handleMouseLeave = () => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    isHoveredRef.current = false;
    if (progressTweenRef.current && isVisibleRef.current && isTabActiveRef.current) {
      progressTweenRef.current.resume();
    }
  };

  // Derive tags for the active project
  const tags =
    currentProject.tags ||
    currentProject.metrics?.map((m) => m.label) || [
      'Design Systems',
      'Frontend Engineering',
      'Spatial Motion',
    ];

  return (
    <div
      ref={containerRef}
      className={styles.rotatorContainer}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-roledescription="carousel"
      aria-label="Featured Projects Showcase"
    >
      {/* Background Mounting Rail Depth */}
      <div className={styles.mountingRail} data-layer="bg" aria-hidden="true" />

      {/* Main Browser Artifact Plate */}
      <div className={styles.artifactPlate} data-layer="mid">
        {/* Browser Chrome Header */}
        <div className={styles.plateHeader}>
          <div className={styles.browserDots} aria-hidden="true">
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>

          <span className={styles.plateUrl} title={displayDomain}>
            {displayDomain}
          </span>

          <div className={styles.badgeGroup}>
            <span className={styles.stateBadge}>
              FEATURED // {currentProject.number}
            </span>
          </div>
        </div>

        {/* Subtle Rotation Progress Line */}
        {isMultiProject && !reducedMotion && (
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressBarRef} className={styles.progressBar} />
          </div>
        )}

        {/* Transitioning Content Body */}
        <div ref={contentWrapRef} className={styles.plateBody}>
          <div className={styles.categoryRow}>
            <span className={styles.categoryTag}>{currentProject.category}</span>
            <span className={styles.yearTag}>{currentProject.year}</span>
          </div>

          <h3 className={styles.stageHeadline}>{currentProject.title}</h3>

          <p className={styles.stageDescription}>{currentProject.description}</p>

          <div className={styles.disciplinesRow}>
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className={styles.disciplinePill}>
                {tag}
              </span>
            ))}
          </div>

          <div className={styles.actionRow}>
            <a
              href={currentProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.exploreLink}
              aria-label={`Explore live platform for ${currentProject.title}`}
            >
              <span>Explore Live Platform</span>
              <span className={styles.exploreArrow} aria-hidden="true">
                ↗
              </span>
            </a>
            <span className={styles.clientTag}>{currentProject.client}</span>
          </div>
        </div>
      </div>

      {/* Foreground Tactile Status Chip */}
      <div className={styles.floatingChip} data-layer="fg">
        <span className={styles.chipDot} />
        <span>
          {isMultiProject
            ? `FEATURED WORK // 0${currentIndex + 1} OF 0${activeProjects.length}`
            : 'FEATURED WORK'}
        </span>
      </div>
    </div>
  );
}
