/**
 * sections/Work/ProjectPreview.tsx
 *
 * Distinct Editorial Exhibition Compositions with Interactive Tactile Responses:
 *   - DUN (Dunowen House): Warm coastal heritage retreat, ivory & Irish moss palette.
 *   - BEC (Bechtel): Global engineering & mega-infrastructure archive, steel-slate plate.
 *   - PEN (Pentagram): Partner-led multi-disciplinary design consultancy, stark monochrome typography.
 *   - AMA (Aman): Sanctuary-driven luxury hospitality, serene architectural tranquility.
 *   - HAR (Harper Construction): Commercial general contracting & design-build facilities.
 *   - TIL (Studio Tilt): Context-driven architecture & spatial materiality studio.
 *   - XPO (X+O): Sensory retail, hospitality & wellness interior environments.
 *   - CIV (Civilisation): Deep slate architectural advisory dossier.
 *   - PER (Perspect Hues): Tactile materiality studio, interactive physical swatch crossfade.
 *   - ZER (Zeris Real Estate): Platform engine, interactive asset acquisition & yield simulator.
 */

import { useState } from 'react';
import type { Project } from '../../types';
import styles from './Work.module.css';

interface ProjectPreviewProps {
  project: Project;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  // Interactive state for Zeris calculator
  const [propertyPrice, setPropertyPrice] = useState(1450000);
  const [activeSwatch, setActiveSwatch] = useState(0);

  // Swatches for Perspect Hues
  const swatches = [
    { name: 'Ochre Limestone', hex: '#D4A373', desc: 'Honed French slab' },
    { name: 'Raw Belgian Linen', hex: '#E6DED3', desc: 'Undyed heavy weave' },
    { name: 'Smoked Bog Oak', hex: '#2A2421', desc: 'Brushed matte timber' },
    { name: 'Brushed Bronze', hex: '#B08968', desc: 'Hand-patinated hardware' },
  ];

  const key = project.atmosphere || project.number;

  switch (key) {
    case 'dun': // 01 DUNOWEN HOUSE — Warm Heritage Coastal Sanctuary
      return (
        <div className={`${styles.previewPlate} ${styles.previewDunowen}`}>
          <div className={styles.previewHeaderDunowen}>
            <div className={styles.browserDotsDunowen}>
              <span className={styles.dotDunowen} />
              <span className={styles.dotDunowen} />
              <span className={styles.dotDunowen} />
            </div>
            <span className={styles.previewUrlDunowen}>dunowenhouse.ie</span>
            <span className={styles.liveBadgeDunowen}>EST. 1771 // WEST CORK</span>
          </div>

          <div className={styles.dunowenHero}>
            <div className={styles.dunowenTop}>
              <span className={styles.dunowenLocation}>SANDS COVE, CLONAKILTY</span>
              <span className={styles.dunowenLogo}>DUNOWEN HOUSE</span>
              <span className={styles.dunowenTag}>EXCLUSIVE PRIVATE HIRE</span>
            </div>

            <div className={styles.dunowenBody}>
              <div className={styles.dunowenQuoteBox}>
                <span className={styles.dunowenEst}>18th-Century Luxury Coastal Sanctuary</span>
                <h4 className={styles.dunowenTitle}>
                  Surrounded by Private Woods, Historic Walled Gardens & Wild Atlantic Coves
                </h4>
              </div>

              <div className={styles.dunowenPillars}>
                <div className={styles.dunPillar}>
                  <span className={styles.dunPillarNum}>01</span>
                  <strong>Private Retreats</strong>
                  <small>Exclusive 6-suite estate hire</small>
                </div>
                <div className={styles.dunPillar}>
                  <span className={styles.dunPillarNum}>02</span>
                  <strong>Bespoke Dining</strong>
                  <small>Estate-grown organic kitchen</small>
                </div>
                <div className={styles.dunPillar}>
                  <span className={styles.dunPillarNum}>03</span>
                  <strong>Intimate Weddings</strong>
                  <small>Coastal ceremonies & celebrations</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'bec': // 02 BECHTEL — Global Mega-Infrastructure & Engineering
      return (
        <div className={`${styles.previewPlate} ${styles.previewBechtel}`}>
          <div className={styles.previewHeader}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>bechtel.com</span>
            <span className={styles.liveBadgeCiv}>GLOBAL INFRASTRUCTURE</span>
          </div>

          <div className={styles.civilisationHero}>
            <div className={styles.civilisationNav}>
              <span className={styles.civilisationLogo}>BECHTEL</span>
              <div className={styles.civilisationNavLinks}>
                <span className={styles.activeLink}>PROJECTS</span>
                <span>INFRASTRUCTURE</span>
                <span>ENERGY</span>
                <span>SUSTAINABILITY</span>
              </div>
            </div>

            <div className={styles.civilisationContent}>
              <div className={styles.civTopTag}>ENGINEERING & CONSTRUCTION // WORLDWIDE</div>
              <h4 className={styles.civilisationTitle}>
                EXTRAORDINARY MEGA-PROJECTS DELIVERED ACROSS THE GLOBE
              </h4>
              <p className={styles.civilisationSub}>
                Partnering with industry and governments to engineer critical transportation, clean energy, and advanced facilities.
              </p>

              <div className={styles.civilisationGrid}>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>Global</span>
                  <span className={styles.civMetricLabel}>Project Delivery</span>
                </div>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>Multi-Sector</span>
                  <span className={styles.civMetricLabel}>Energy & Defense</span>
                </div>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>Standard</span>
                  <span className={styles.civMetricLabel}>Engineering Spec</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'pen': // 03 PENTAGRAM — Multi-Disciplinary Design Studio
      return (
        <div className={`${styles.previewPlate} ${styles.previewPentagram}`}>
          <div className={styles.previewHeader}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>pentagram.com</span>
            <span className={styles.liveBadgePerspect}>DESIGN CONSULTANCY</span>
          </div>

          <div className={styles.perspectHero}>
            <div className={styles.perspectNav}>
              <span className={styles.perspectLogo}>PENTAGRAM</span>
              <span className={styles.perspectSubtitle}>STUDIOS // WORLDWIDE</span>
            </div>

            <div className={styles.perspectContent}>
              <div className={styles.perspectLeft}>
                <span className={styles.perspectTag}>MULTI-DISCIPLINARY DESIGN</span>
                <h4 className={styles.perspectTitle}>
                  “The world’s largest independently owned design studio, owned and run by partners.”
                </h4>
                <div className={styles.perspectActiveMaterial}>
                  <strong>Disciplines:</strong> Brand Identity, Architecture, Editorial, Digital Systems
                </div>
              </div>

              <div className={styles.perspectRight}>
                <span className={styles.swatchTitle}>Core Practice Areas</span>
                <div className={styles.disciplinesGrid}>
                  <div className={styles.practiceCard}>
                    <strong>Identity & Strategy</strong>
                    <small>Iconic visual systems</small>
                  </div>
                  <div className={styles.practiceCard}>
                    <strong>Spatial & Architecture</strong>
                    <small>Built environments</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ama': // 04 AMAN — Sanctuary Luxury Hospitality
      return (
        <div className={`${styles.previewPlate} ${styles.previewAman}`}>
          <div className={styles.previewHeaderDunowen}>
            <div className={styles.browserDotsDunowen}>
              <span className={styles.dotDunowen} />
              <span className={styles.dotDunowen} />
              <span className={styles.dotDunowen} />
            </div>
            <span className={styles.previewUrlDunowen}>aman.com</span>
            <span className={styles.liveBadgeDunowen}>SANCTUARY RESORTS</span>
          </div>

          <div className={styles.dunowenHero}>
            <div className={styles.dunowenTop}>
              <span className={styles.dunowenLocation}>GLOBAL DESTINATIONS</span>
              <span className={styles.dunowenLogo}>AMAN</span>
              <span className={styles.dunowenTag}>PEACE & SANCTUARY</span>
            </div>

            <div className={styles.dunowenBody}>
              <div className={styles.dunowenQuoteBox}>
                <span className={styles.dunowenEst}>Architectural Serenity & Restraint</span>
                <h4 className={styles.dunowenTitle}>
                  Secluded Sanctuaries Meticulously Integrated into Inspiring Natural Landscapes
                </h4>
              </div>

              <div className={styles.dunowenPillars}>
                <div className={styles.dunPillar}>
                  <span className={styles.dunPillarNum}>01</span>
                  <strong>Amangiri</strong>
                  <small>Utah Desert Sanctuary</small>
                </div>
                <div className={styles.dunPillar}>
                  <span className={styles.dunPillarNum}>02</span>
                  <strong>Aman Tokyo</strong>
                  <small>Urban Sanctuary</small>
                </div>
                <div className={styles.dunPillar}>
                  <span className={styles.dunPillarNum}>03</span>
                  <strong>Aman Venice</strong>
                  <small>Grand Canal Heritage</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'har': // 05 HARPER CONSTRUCTION — General Contracting & Design-Build
      return (
        <div className={`${styles.previewPlate} ${styles.previewHarper}`}>
          <div className={styles.previewHeader}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>harperconstruction.com</span>
            <span className={styles.liveBadgeZeris}>GENERAL CONTRACTING</span>
          </div>

          <div className={styles.civilisationHero}>
            <div className={styles.civilisationNav}>
              <span className={styles.civilisationLogo}>HARPER CONSTRUCTION</span>
              <div className={styles.civilisationNavLinks}>
                <span className={styles.activeLink}>PORTFOLIO</span>
                <span>DESIGN-BUILD</span>
                <span>DEFENSE</span>
                <span>SAFETY</span>
              </div>
            </div>

            <div className={styles.civilisationContent}>
              <div className={styles.civTopTag}>COMMERCIAL & INSTITUTIONAL // SINCE 1974</div>
              <h4 className={styles.civilisationTitle}>
                DESIGN-BUILD EXCELLENCE ACROSS COMPLEX BUILT FACILITIES
              </h4>
              <p className={styles.civilisationSub}>
                Delivering high-performance aviation, healthcare, educational, and defense installations with unmatched craftsmanship.
              </p>

              <div className={styles.civilisationGrid}>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>Design-Build</span>
                  <span className={styles.civMetricLabel}>Primary Delivery</span>
                </div>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>Institutional</span>
                  <span className={styles.civMetricLabel}>Aviation & Defense</span>
                </div>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>Integrity</span>
                  <span className={styles.civMetricLabel}>Safety & Quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'til': // 06 STUDIO TILT — Context-Driven Architecture & Interiors
      return (
        <div className={`${styles.previewPlate} ${styles.previewTilt}`}>
          <div className={styles.previewHeaderPerspect}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>studiotilt.in</span>
            <span className={styles.liveBadgePerspect}>ARCHITECTURE STUDIO</span>
          </div>

          <div className={styles.perspectHero}>
            <div className={styles.perspectNav}>
              <span className={styles.perspectLogo}>STUDIO TILT</span>
              <span className={styles.perspectSubtitle}>ARCHITECTURE & INTERIORS</span>
            </div>

            <div className={styles.perspectContent}>
              <div className={styles.perspectLeft}>
                <span className={styles.perspectTag}>SPATIAL ARCHITECTURE & CONTEXT</span>
                <h4 className={styles.perspectTitle}>
                  “Crafting spaces that respond to regional climate, honest materials, and lived rituals.”
                </h4>
                <div className={styles.perspectActiveMaterial}>
                  <strong>Focus:</strong> Residential, Commercial, Landscape & Spatial Masterplanning
                </div>
              </div>

              <div className={styles.perspectRight}>
                <span className={styles.swatchTitle}>Core Architectural Values</span>
                <div className={styles.disciplinesGrid}>
                  <div className={styles.practiceCard}>
                    <strong>Climate & Light</strong>
                    <small>Natural ventilation</small>
                  </div>
                  <div className={styles.practiceCard}>
                    <strong>Material Truth</strong>
                    <small>Local stone & timber</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'xpo': // 07 X+O — Spatial Design, Retail & Hospitality
      return (
        <div className={`${styles.previewPlate} ${styles.previewXpo}`}>
          <div className={styles.previewHeaderPerspect}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>xpluso.co</span>
            <span className={styles.liveBadgePerspect}>SPATIAL DESIGN</span>
          </div>

          <div className={styles.perspectHero}>
            <div className={styles.perspectNav}>
              <span className={styles.perspectLogo}>X+O</span>
              <span className={styles.perspectSubtitle}>RETAIL & HOSPITALITY</span>
            </div>

            <div className={styles.perspectContent}>
              <div className={styles.perspectLeft}>
                <span className={styles.perspectTag}>EXPERIENTIAL SPATIAL ENVIRONMENTS</span>
                <h4 className={styles.perspectTitle}>
                  “Designing sensory retail, dining, and wellness spaces that connect people and brands.”
                </h4>
                <div className={styles.perspectActiveMaterial}>
                  <strong>Disciplines:</strong> Spatial Identity, Interior Architecture, Lighting & Customer Journey
                </div>
              </div>

              <div className={styles.perspectRight}>
                <span className={styles.swatchTitle}>Sector Focus</span>
                <div className={styles.disciplinesGrid}>
                  <div className={styles.practiceCard}>
                    <strong>Experiential Retail</strong>
                    <small>Flagships & pop-ups</small>
                  </div>
                  <div className={styles.practiceCard}>
                    <strong>Wellness & Dining</strong>
                    <small>Atmospheric interiors</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'civ': // CIVILISATION — Institutional Architectural Dossier
      return (
        <div className={`${styles.previewPlate} ${styles.previewCivilisation}`}>
          <div className={styles.previewHeader}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>civilisationn.netlify.app</span>
            <span className={styles.liveBadgeCiv}>LIVE DOSSIER</span>
          </div>

          <div className={styles.civilisationHero}>
            <div className={styles.civilisationNav}>
              <span className={styles.civilisationLogo}>CIVILISATION</span>
              <div className={styles.civilisationNavLinks}>
                <span className={styles.activeLink}>DOSSIER</span>
                <span>TRACK RECORD</span>
                <span>CAPABILITIES</span>
                <span>STUDIO</span>
              </div>
            </div>

            <div className={styles.civilisationContent}>
              <div className={styles.civTopTag}>PROPERTY & DEVELOPMENT ADVISORY // 2024</div>
              <h4 className={styles.civilisationTitle}>
                STRATEGIC VALUE CREATION ACROSS THE BUILT ENVIRONMENT
              </h4>
              <p className={styles.civilisationSub}>
                Advising institutional capital, private family offices, and developers on prime asset curation and portfolio strategy.
              </p>

              <div className={styles.civilisationGrid}>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>€450M+</span>
                  <span className={styles.civMetricLabel}>Portfolio Advisory</span>
                </div>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>24+</span>
                  <span className={styles.civMetricLabel}>Active Assets</span>
                </div>
                <div className={styles.civCard}>
                  <span className={styles.civMetric}>100%</span>
                  <span className={styles.civMetricLabel}>Institutional Grade</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'per': // PERSPECT HUES — Tactile Materiality Studio with Crossfade
      return (
        <div className={`${styles.previewPlate} ${styles.previewPerspect}`}>
          <div className={styles.previewHeaderPerspect}>
            <div className={styles.browserDots}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
            <span className={styles.previewUrl}>perspect-hues.netlify.app</span>
            <span className={styles.liveBadgePerspect}>SPATIAL ARCHIVE</span>
          </div>

          <div className={styles.perspectHero}>
            <div className={styles.perspectNav}>
              <span className={styles.perspectLogo}>PERSPECT HUES</span>
              <span className={styles.perspectSubtitle}>SPATIAL ARCHIVE // 2024</span>
            </div>

            <div className={styles.perspectContent}>
              <div className={styles.perspectLeft}>
                <span className={styles.perspectTag}>MATERIALITY & LIGHT CALIBRATION</span>
                <h4 className={styles.perspectTitle}>
                  “Spaces sculpted through sensory restraint, natural texture, and architectural silence.”
                </h4>
                <div className={styles.perspectActiveMaterial}>
                  <strong>Active Sample:</strong> {swatches[activeSwatch].name} — <em>{swatches[activeSwatch].desc}</em>
                </div>
              </div>

              <div className={styles.perspectRight}>
                <span className={styles.swatchTitle}>Tactile Material Palette</span>
                <div className={styles.swatchGrid}>
                  {swatches.map((swatch, idx) => (
                    <button
                      key={swatch.name}
                      type="button"
                      className={`${styles.swatchButton} ${activeSwatch === idx ? styles.swatchActive : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveSwatch(idx);
                      }}
                      title={swatch.name}
                    >
                      <span className={styles.swatchColor} style={{ backgroundColor: swatch.hex }} />
                      <span className={styles.swatchLabel}>{swatch.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'zer': // ZERIS REAL ESTATE — Platform Engine with Live Calculator
      {
        const estimatedYield = (propertyPrice * 0.058).toLocaleString('en-US', { maximumFractionDigits: 0 });
        const monthlyMortgage = (propertyPrice * 0.0048).toLocaleString('en-US', { maximumFractionDigits: 0 });

        return (
          <div className={`${styles.previewPlate} ${styles.previewZeris}`}>
            <div className={styles.previewHeader}>
              <div className={styles.browserDots}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
              </div>
              <span className={styles.previewUrl}>zeris-real-estate.netlify.app</span>
              <span className={styles.liveBadgeZeris}>PLATFORM ENGINE</span>
            </div>

            <div className={styles.zerisHero}>
              <div className={styles.zerisNav}>
                <span className={styles.zerisLogo}>ZERIS REAL ESTATE</span>
                <div className={styles.zerisPills}>
                  <span className={styles.zerisLive}>● 142 Active Listings</span>
                  <span className={styles.zerisTag}>Direct WhatsApp Access</span>
                </div>
              </div>

              <div className={styles.zerisContent}>
                <div className={styles.zerisCalcContainer}>
                  <div className={styles.zerisCalcHeader}>
                    <div>
                      <h5 className={styles.zerisCalcTitle}>Interactive Acquisition & Yield Simulator</h5>
                      <span className={styles.zerisCalcSub}>Instant financial modeling for prime acquisitions</span>
                    </div>
                    <span className={styles.zerisChip}>5.8% ARR</span>
                  </div>

                  <div className={styles.zerisSliderRow}>
                    <div className={styles.sliderLabelRow}>
                      <span>Target Asset Value</span>
                      <strong>${propertyPrice.toLocaleString('en-US')}</strong>
                    </div>
                    <input
                      type="range"
                      min="500000"
                      max="5000000"
                      step="50000"
                      value={propertyPrice}
                      onChange={(e) => setPropertyPrice(Number(e.target.value))}
                      className={styles.zerisRange}
                      aria-label="Target asset value slider"
                    />
                  </div>

                  <div className={styles.zerisMetricsRow}>
                    <div className={styles.zerisMetricCard}>
                      <small>Est. Annual Yield</small>
                      <strong>${estimatedYield} /yr</strong>
                    </div>
                    <div className={styles.zerisMetricCard}>
                      <small>Est. Monthly Debt</small>
                      <strong>${monthlyMortgage} /mo</strong>
                    </div>
                    <div className={styles.zerisMetricCard}>
                      <small>Acquisition Fee</small>
                      <strong>1.5% Direct</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

    default:
      return null;
  }
}
