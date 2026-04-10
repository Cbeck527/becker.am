import type { ImageMetadata } from 'astro';
import { useCallback, useEffect, useRef, useState } from 'react';
import Window from '@/components/window';
import type { WindowButton } from '@/components/windowButton';
import img1 from '@/src/assets/photos/31710024.jpg';
import img2 from '@/src/assets/photos/42740014.jpg';
import img3 from '@/src/assets/photos/MG_5236.jpg';
import img4 from '@/src/assets/photos/MG_6238.jpg';
import img5 from '@/src/assets/photos/MG_6372-1.jpg';
import img6 from '@/src/assets/photos/MG_6712.jpg';
import styles from './photos.module.css';

type Photo = {
  src: ImageMetadata;
  title: string;
  alt: string;
};

const images: Photo[] = [
  {
    src: img1,
    title: '31710024.jpg',
    alt: 'Silhouette of person with surfboard at sunset',
  },
  {
    src: img2,
    title: '42740014.jpg',
    alt: 'Adam and Jesse at Red Rock Canyon',
  },
  { src: img3, title: 'MG_5236.jpg', alt: 'A fixed gear bike wheel' },
  {
    src: img4,
    title: 'MG_6238.jpg',
    alt: 'Studio portrait of Sam Morrison (@SamTheCobra) at Syracuse University',
  },
  {
    src: img5,
    title: 'MG_6372-1.jpg',
    alt: 'Vines on the side of Hendricks Chapel at Syracuse University',
  },
  {
    src: img6,
    title: 'MG_6712.jpg',
    alt: 'The sun peaking through the woods on a hike in Ithaca, NY',
  },
];

export default function Photos() {
  const [maximizedIndex, setMaximizedIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const activeImage = maximizedIndex === null ? null : images[maximizedIndex];

  const closeViewer = useCallback(() => {
    setMaximizedIndex((currentIndex) => {
      if (currentIndex === null) {
        return currentIndex;
      }

      requestAnimationFrame(() => {
        triggerRefs.current[currentIndex]?.focus();
      });

      return null;
    });
  }, []);

  useEffect(() => {
    if (maximizedIndex === null) {
      return;
    }

    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      event.preventDefault();
      closeViewer();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeViewer, maximizedIndex]);

  return (
    <>
      <div className="flex flex-wrap gap-2 pt-2 items-center">
        {images.map((image, index) => {
          const openViewer = () => setMaximizedIndex(index);

          const buttons: WindowButton[] = [
            { type: 'minimize', disabled: true },
            {
              type: 'maximize',
              onClick: openViewer,
            },
            { type: 'close', disabled: true },
          ];

          return (
            <div key={image.title}>
              <Window
                icon="jpeg"
                title={image.title}
                buttons={buttons}
                extraWindowClasses="sm:max-w-2xl">
                <button
                  ref={(element) => {
                    triggerRefs.current[index] = element;
                  }}
                  type="button"
                  className={styles.imageButton}
                  aria-label={`Open ${image.title}`}
                  onClick={openViewer}>
                  <img
                    src={image.src.src}
                    width={image.src.width}
                    height={image.src.height}
                    alt={image.alt}
                  />
                </button>
              </Window>
            </div>
          );
        })}
      </div>
      {activeImage && (
        <div
          ref={dialogRef}
          className={styles.dialog}
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          tabIndex={-1}>
          <button
            type="button"
            className={styles.backdropButton}
            aria-label="Close photo viewer"
            onClick={closeViewer}
          />
          <Window
            icon="jpeg"
            title={activeImage.title}
            buttons={[
              { type: 'minimize', disabled: true },
              { type: 'restore', onClick: closeViewer },
              { type: 'close', onClick: closeViewer },
            ]}
            extraWindowClasses={styles.dialogWindow}>
            <img
              src={activeImage.src.src}
              width={activeImage.src.width}
              height={activeImage.src.height}
              alt={activeImage.alt}
              className="h-auto max-h-[80vh] w-full object-contain"
            />
          </Window>
        </div>
      )}
    </>
  );
}
