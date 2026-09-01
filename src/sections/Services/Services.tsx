/**
 * sections/Services/Services.tsx
 *
 * Dedicated Services & Capabilities Section
 * POSITIONING: DESIGN // DEVELOPMENT // SEO // GEO // AEO // LOCAL VISIBILITY
 *
 * Editorial list & capability architecture:
 * 1. Staggered section entrance with masked heading
 * 2. Scroll-linked active service row progression
 * 3. Restrained, tactile hover & focus interactions (title shift, terracotta accent rule, capability expansion)
 * 4. Distinct secondary styling for Service 06 (Conversion & Digital Presence)
 * 5. Full mobile & reduced-motion handling
 */

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../../content/portfolio';
import { EASINGS, MOTION_CONFIG } from '../../motion';
import styles from './Services.module.css';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  reducedMotion?: boolean;
}

export function Services({ reducedMotion = false }: ServicesProps) {
  const [activeService, setActiveService] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      gsap.set(
        [
          headerRef.current,
          titleRef.current?.querySelectorAll(`.${styles.titleLineInner}`),
          leadRef.current,
          listRef.current?.querySelectorAll(`.${styles.serviceRow}`),
        ],
        { opacity: 1, x: 0, y: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= MOTION_CONFIG.MOBILE_BREAKPOINT;
      const titleLines = titleRef.current?.querySelectorAll(`.${styles.titleLineInner}`);
      const rows = gsap.utils.toArray<HTMLElement>(`.${styles.serviceRow}`);

      // ── 1. INITIAL OFF-STAGE STATE ──────────────────────────
      gsap.set(headerRef.current, { opacity: 0, y: 15 });
      if (titleLines) {
        gsap.set(titleLines, { opacity: 0, yPercent: 105 });
      }
      gsap.set(leadRef.current, { opacity: 0, y: 16 });
      if (rows.length > 0) {
        gsap.set(rows, { opacity: 0, y: 28 });
      }

      // ── 2. STAGGERED ENTRANCE TIMELINE ───────────────────────
      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 82%',
          toggleActions: 'play none none none',
        },
        defaults: { ease: EASINGS.editorialOut },
      });

      // Section metadata badge
      entranceTl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.65 }, 0.00);

      // Masked title reveal
      if (titleLines) {
        entranceTl.to(titleLines, { opacity: 1, yPercent: 0, duration: 0.95 }, 0.08);
      }

      // Lead manifesto
      entranceTl.to(leadRef.current, { opacity: 1, y: 0, duration: 0.75 }, 0.20);

      // Staggered service rows
      if (rows.length > 0) {
        entranceTl.to(
          rows,
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.08,
          },
          0.30
        );
      }

      // ── 3. SCROLL-LINKED ACTIVE ROW HIGHLIGHTING ──────────────
      rows.forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 65%',
          end: 'bottom 35%',
          onEnter: () => setActiveService(index),
          onEnterBack: () => setActiveService(index),
        });
      });

      // ── 4. SOFT EXIT RECESSION ──────────────────────────────
      if (!isMobile) {
        gsap.to(section, {
          opacity: 0.96,
          y: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'bottom 85%',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`shot-container ${styles.servicesSection}`}
      id="services"
      aria-label="Services and Capabilities Architecture"
    >
      <div className={styles.inner}>
        {/* Section Header */}
        <header className={styles.sectionHeader}>
          <div ref={headerRef} className={styles.badgeRow}>
            <span className={styles.sectionEyebrow}>SERVICES // CAPABILITIES</span>
            <span className={styles.serviceCount}>
              0{activeService + 1} of 0{SERVICES.length}
            </span>
          </div>

          <h2 ref={titleRef} className={styles.sectionTitle}>
            <span className={styles.titleMask}>
              <span className={styles.titleLineInner}>
                Design, development & digital visibility engineered to perform.
              </span>
            </span>
          </h2>

          <p ref={leadRef} className={styles.sectionLead}>
            I design and build high-performing digital experiences, then optimize them so the right people can actually find them.
          </p>
        </header>

        {/* Editorial Service Capability Architecture */}
        <div ref={listRef} className={styles.serviceList} role="list">
          {SERVICES.map((service, index) => {
            const isActive = activeService === index;
            const isSecondary = service.isSecondary;

            return (
              <article
                key={service.number}
                className={`${styles.serviceRow} ${isActive ? styles.rowActive : ''} ${isSecondary ? styles.rowSecondary : ''}`}
                onClick={() => setActiveService(index)}
                onMouseEnter={() => setActiveService(index)}
                role="listitem"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveService(index);
                  }
                }}
                aria-label={`${service.number} ${service.title}`}
              >
                {/* Accent terracotta rule responding to interaction */}
                <div className={styles.rowAccentBar} aria-hidden="true" />

                <div className={styles.rowGrid}>
                  {/* Column 1: Number & Status */}
                  <div className={styles.colNumber}>
                    <span className={styles.serviceNum}>{service.number}</span>
                    <span className={styles.statusDot} aria-hidden="true" />
                  </div>

                  {/* Column 2: Title & Editorial Subtitle */}
                  <div className={styles.colTitle}>
                    {service.subtitle && (
                      <span className={styles.serviceSubtitle}>{service.subtitle}</span>
                    )}
                    <h3 className={styles.serviceHeading}>{service.title}</h3>
                  </div>

                  {/* Column 3: Description */}
                  <div className={styles.colDescription}>
                    <p className={styles.serviceDesc}>{service.description}</p>
                  </div>

                  {/* Column 4: Structured Capabilities */}
                  <div className={styles.colCapabilities}>
                    <div className={styles.capabilityPills}>
                      {service.capabilities.map((cap) => (
                        <span key={cap} className={styles.capabilityPill}>
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
