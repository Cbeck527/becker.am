import type { ImageMetadata } from 'astro';
import pdf7 from './pdf-icons/pdf-7.svg';
import pdf98 from './pdf-icons/pdf-98.svg';
import pdfXP from './pdf-icons/pdf-xp.svg';
import styles from './resumeIcon.module.css';

const resumeHref = '/Resume.pdf';

const icons: [ImageMetadata, string][] = [
  [pdf98, styles.icon98],
  [pdfXP, styles.iconXP],
  [pdf7, styles.icon7],
];

export default function ResumeIcon() {
  return (
    // Drags like a window: the whole icon is its own drag handle.
    <a
      className={styles.desktopIcon}
      href={resumeHref}
      draggable={false}
      data-draggable-window
      data-window-drag-handle>
      {icons.map(([image, className]) => (
        <img
          key={className}
          src={image.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={className}
        />
      ))}
      <span className={styles.label}>Resume.pdf</span>
    </a>
  );
}
