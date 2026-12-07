import type { ButtonHTMLAttributes } from 'react';
import styles from './Button.module.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

function Button({ children, variant = 'primary', type = 'button', fullWidth = false, ...props }: ButtonProps) {
  const classNames = [styles.button, styles[variant], fullWidth ? styles.fullWidth : ''].filter(Boolean).join(' ');

  return (
    <button type={type} className={classNames} {...props}>
      {children}
    </button>
  );
}

export default Button;
