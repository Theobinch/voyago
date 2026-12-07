import styles from './TravelBackground.module.css';

function TravelBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />
    </div>
  );
}

export default TravelBackground;
