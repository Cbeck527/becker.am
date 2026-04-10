import Link from 'next/link';
import styles from './navButton.module.css';

type InternalNavButtonProps = {
  kind: 'internal';
  text: string;
  href: string;
};

type ExternalNavButtonProps = {
  kind: 'external';
  text: string;
  href: string;
};

type DisabledNavButtonProps = {
  kind: 'disabled';
  text: string;
};

type NavButtonProps = InternalNavButtonProps | ExternalNavButtonProps | DisabledNavButtonProps;

export default function NavButton(props: NavButtonProps) {
  const label = <span className={styles.label}>{props.text}</span>;

  if (props.kind === 'disabled') {
    return (
      <button type="button" className={styles.button} disabled>
        {label}
      </button>
    );
  }

  if (props.kind === 'external') {
    return (
      <a className={styles.button} href={props.href}>
        {label}
      </a>
    );
  }

  return (
    <Link className={styles.button} href={props.href}>
      {label}
    </Link>
  );
}
