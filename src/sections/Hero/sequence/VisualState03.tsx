/**
 * sections/Hero/sequence/VisualState03.tsx
 *
 * State 03 — Architectural / Project Artifact (Scroll progress: 0.66 → 0.88)
 *
 * Sculptural spatial artifact bridging into Project 01 Civilisation:
 * - Structured architectural grid matrix
 * - Multi-tier elevation volumes
 * - Institutional asset track record summary
 */

import styles from './HeroVisualSequence.module.css';

interface VisualState03Props {
  reducedMotion?: boolean;
}

export function VisualState03({ reducedMotion: _reducedMotion = false }: VisualState03Props) {
  return (
    <div className={`${styles.stateContainer} ${styles.state03}`}>
      {/* Background Dimensional Framework */}
      <div className={styles.frameworkGrid} data-layer="bg">
        <span className={styles.frameworkAxisX} />
        <span className={styles.frameworkAxisY} />
      </div>

      {/* Main Architectural Artifact Monolith */}
      <div className={styles.monolithPlate} data-layer="mid">
        <div className={styles.plateHeader}>
          <div className={styles.browserDots}>
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>
          <span className={styles.plateUrl}>civilisation.dossier/curation</span>
          <span className={styles.stateBadge}>03 // ARCHITECTURE</span>
        </div>

        <div className={styles.monolithBody}>
          <div className={styles.monolithHeader}>
            <span className={styles.monolithTag}>SPATIAL CURATION // BUILT ENVIRONMENT</span>
            <h4 className={styles.monolithTitle}>
              INSTITUTIONAL ASSET DOSSIER
            </h4>
          </div>

          {/* Isometric Architectural Structure Visual */}
          <div className={styles.structureDiagram}>
            <div className={styles.structureFloor}>
              <span className={styles.floorIndex}>LEVEL 03</span>
              <span className={styles.floorData}>PORTFOLIO STRATEGY // €450M+</span>
            </div>
            <div className={styles.structureFloor}>
              <span className={styles.floorIndex}>LEVEL 02</span>
              <span className={styles.floorData}>24 ACTIVE PRIME ASSETS</span>
            </div>
            <div className={styles.structureFloor}>
              <span className={styles.floorIndex}>LEVEL 01</span>
              <span className={styles.floorData}>EDITORIAL INFORMATION ARCHITECTURE</span>
            </div>
          </div>

          <div className={styles.monolithFooter}>
            <span className={styles.bridgePrompt}>APPROACHING PROJECT 01</span>
            <span className={styles.bridgeArrow}>↓</span>
          </div>
        </div>
      </div>

      {/* Foreground Precision Scale Bar */}
      <div className={styles.scaleBarBlock} data-layer="fg">
        <span className={styles.scaleUnit}>0.0</span>
        <div className={styles.scaleRuler}>
          <span className={styles.tick} />
          <span className={styles.tickMajor} />
          <span className={styles.tick} />
          <span className={styles.tickMajor} />
          <span className={styles.tick} />
        </div>
        <span className={styles.scaleUnit}>100.0</span>
      </div>
    </div>
  );
}
