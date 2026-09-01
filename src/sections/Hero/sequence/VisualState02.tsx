/**
 * sections/Hero/sequence/VisualState02.tsx
 *
 * State 02 — Creative Workspace / Digital Workshop (Scroll progress: 0.32 → 0.66)
 *
 * Miniature creative workshop environment:
 * - Studio display with real-time UI matrix
 * - Physical material swatches (linen, stone, oak)
 * - Typography print sheet artifact
 * - Architectural model silhouette block
 */

import styles from './HeroVisualSequence.module.css';

interface VisualState02Props {
  reducedMotion?: boolean;
}

export function VisualState02({ reducedMotion: _reducedMotion = false }: VisualState02Props) {
  return (
    <div className={`${styles.stateContainer} ${styles.state02}`}>
      {/* Background Studio Surface */}
      <div className={styles.studioBackdrop} data-layer="bg" />

      {/* Main Workshop Workspace Card */}
      <div className={styles.workspaceCard} data-layer="mid">
        {/* Workspace Top Bar */}
        <div className={styles.workspaceHeader}>
          <div className={styles.browserDots}>
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>
          <span className={styles.plateUrl}>studio.bhushan.dev/workspace</span>
          <span className={styles.stateBadge}>02 // WORKSHOP</span>
        </div>

        <div className={styles.workspaceBody}>
          {/* Top Row: Mini Wireframe & Typography Print Sheet */}
          <div className={styles.workspaceTopGrid}>
            <div className={styles.displayMini}>
              <span className={styles.miniLabel}>SPATIAL INTERPOLATION</span>
              <div className={styles.wireframeGrid}>
                <span className={styles.gridLine} />
                <span className={styles.gridLine} />
                <span className={styles.gridLine} />
                <div className={styles.gridFocusBox}>
                  <small>INTERACTION // GSAP</small>
                </div>
              </div>
            </div>

            <div className={styles.printProof}>
              <span className={styles.proofTag}>PRINT SPEC 04</span>
              <h4 className={styles.proofTitle}>GROTESK // MONO</h4>
              <p className={styles.proofBody}>Editorial scale calibration for modern spatial web systems.</p>
            </div>
          </div>

          {/* Bottom Row: Tactile Material Swatch Strip */}
          <div className={styles.swatchStrip}>
            <span className={styles.swatchStripLabel}>MATERIAL SAMPLES:</span>
            <div className={styles.miniSwatches}>
              <div className={styles.miniSwatch}>
                <span className={styles.swatchDot} style={{ background: '#D4A373' }} />
                <span>Ochre Stone</span>
              </div>
              <div className={styles.miniSwatch}>
                <span className={styles.swatchDot} style={{ background: '#E6DED3' }} />
                <span>Raw Linen</span>
              </div>
              <div className={styles.miniSwatch}>
                <span className={styles.swatchDot} style={{ background: '#2A2421' }} />
                <span>Smoked Oak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground Architectural Silhouette Block */}
      <div className={styles.elevationModelBlock} data-layer="fg">
        <span className={styles.elevationLabel}>MASSING MODEL // 1:100</span>
        <div className={styles.modelShapes}>
          <div className={styles.modelBar} style={{ height: '34px' }} />
          <div className={styles.modelBar} style={{ height: '52px' }} />
          <div className={styles.modelBar} style={{ height: '26px' }} />
        </div>
      </div>
    </div>
  );
}
