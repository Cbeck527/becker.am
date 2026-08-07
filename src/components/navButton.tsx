import styles from './navButton.module.css';

interface Props {
  children: React.ReactNode;
  href?: string;
}

export default function NavButton({ children, href }: Props) {
  const label = <span className={styles.label}>{children}</span>;

  if (!href) {
    return (
      <button type="button" className={styles.button} disabled>
        {label}
      </button>
    );
  }

  return (
    <a className={styles.button} href={href}>
      {label}
    </a>
  );
}
