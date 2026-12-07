import type { ReactNode } from 'react';
import TravelBackground from '../TravelBackground/TravelBackground.tsx';
import styles from './AuthLayout.module.css';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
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
