import styles from './Button.module.css';

function Button({ children, variant = 'primary', type = 'button', fullWidth = false, ...props }) {
  const classNames = [styles.button, styles[variant], fullWidth ? styles.fullWidth : ''].filter(Boolean).join(' ');

  return (
    <button type={type} className={classNames} {...props}>
      {children}
    </button>
  );
}

export default Button;
