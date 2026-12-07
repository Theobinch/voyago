import styles from './TravelBackground.module.css';

// Silhouette d'avion vue de dessus, nez vers le haut (orienté ensuite en CSS).
function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.planeIcon} fill="currentColor" aria-hidden="true">
      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2.5 1.5V22l4-1 4 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

// Chaque avion a un cycle (vol + longue pause) plus long que sa durée de vol :
// il ne traverse donc l'écran que de temps en temps. Les 3 cycles ont des
// durées différentes pour qu'ils ne volent (presque) jamais en même temps.
const PLANES = [
  { id: 'a', color: 'var(--color-blob-violet)', pathClass: 'pathA', duration: 26, delay: -2 },
  { id: 'b', color: 'var(--color-blob-pink)', pathClass: 'pathB', duration: 34, delay: -14 },
  { id: 'c', color: 'var(--color-blob-blue)', pathClass: 'pathC', duration: 29, delay: -9 },
];

// Traînée : des points qui suivent le même chemin avec un léger retard et une
// opacité de plus en plus faible, pour un effet de pointillés qui s'estompent.
const TRAIL_STEPS = [
  { offset: 0.2, opacity: 0.48 },
  { offset: 0.4, opacity: 0.4 },
  { offset: 0.6, opacity: 0.33 },
  { offset: 0.8, opacity: 0.27 },
  { offset: 1.0, opacity: 0.22 },
  { offset: 1.2, opacity: 0.17 },
  { offset: 1.4, opacity: 0.13 },
  { offset: 1.6, opacity: 0.1 },
  { offset: 1.8, opacity: 0.07 },
  { offset: 2.0, opacity: 0.05 },
];

function TravelBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      {PLANES.map((plane) => (
        <div key={plane.id} className={styles.planeGroup}>
          {TRAIL_STEPS.map((step) => (
            <span key={step.offset} className={styles.trailWrap} style={{ opacity: step.opacity }}>
              <span
                className={`${styles.trailDot} ${styles[plane.pathClass]}`}
                style={{
                  background: plane.color,
                  animationDuration: `${plane.duration}s`,
                  animationDelay: `${plane.delay + step.offset}s`,
                }}
              />
            </span>
          ))}
          <div
            className={`${styles.plane} ${styles[plane.pathClass]}`}
            style={{
              color: plane.color,
              animationDuration: `${plane.duration}s`,
              animationDelay: `${plane.delay}s`,
            }}
          >
            <PlaneIcon />
          </div>
        </div>
      ))}
    </div>
  );
}

export default TravelBackground;
