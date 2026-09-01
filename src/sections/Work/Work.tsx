/**
 * sections/Work/Work.tsx
 * CINEMATIC WORK ARCHIVE
 *
 * Distinct project sequences:
 * 1. FEATURED WORK (Completed Production Pieces — Dunowen House)
 * 2. IN PROGRESS (Active Commissions & Platforms — Civilisation, Perspect Hues, Zeris)
 */

import { FEATURED_PROJECTS, IN_PROGRESS_PROJECTS } from '../../content/portfolio';
import { ProjectEntry } from './ProjectEntry';
import styles from './Work.module.css';

interface WorkProps {
  reducedMotion?: boolean;
}

export function Work({ reducedMotion = false }: WorkProps) {
  return (
    <section
      className={styles.workSection}
      id="work"
      aria-label="Selected cinematic projects and digital worlds"
    >
      {/* ── 1. FEATURED WORK ────────────────────────── */}
      <div className={styles.sectionHeaderWrap}>
        <div className={styles.headerInner}>
          <span className={styles.sectionEyebrow}>FEATURED WORK</span>
          <h2 className={styles.sectionTitle}>
            Selected completed websites, platforms & digital systems.
          </h2>
        </div>
      </div>

      <div className={styles.projectSequence}>
        {FEATURED_PROJECTS.map((project) => (
          <ProjectEntry
            key={project.title}
            project={project}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      {/* ── 2. IN PROGRESS ─────────────────── */}
      <div className={styles.sectionHeaderWrap} style={{ marginTop: 'clamp(64px, 10vh, 120px)' }}>
        <div className={styles.headerInner}>
          <span className={styles.sectionEyebrow}>IN PROGRESS</span>
          <h2 className={styles.sectionTitle}>
            Current builds, active platforms & exploratory work.
          </h2>
        </div>
      </div>

      <div className={styles.projectSequence}>
        {IN_PROGRESS_PROJECTS.map((project) => (
          <ProjectEntry
            key={project.title}
            project={project}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}
