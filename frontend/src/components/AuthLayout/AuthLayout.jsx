import TravelBackground from '../TravelBackground/TravelBackground.jsx';
import styles from './AuthLayout.module.css';

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className={styles.page}>
      <TravelBackground />
      <div className={styles.logo}>
        <img src="/logo.png" alt="Voyago" className={styles.logoIcon} />
        <span className={styles.logoText}>Voyago</span>
      </div>

      <div className={styles.card}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;
