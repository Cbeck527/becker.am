import type { ImageMetadata } from 'astro';
import { useCallback, useEffect, useRef, useState } from 'react';
import Window, { type WindowControl } from '@/components/window';
import bike from '@/assets/photos/MG_5236.jpg';
import chapel from '@/assets/photos/MG_6372-1.jpg';
import portrait from '@/assets/photos/MG_6238.jpg';
import redRock from '@/assets/photos/42740014.jpg';
import sunset from '@/assets/photos/31710024.jpg';
import woods from '@/assets/photos/MG_6712.jpg';
import desktop from '@/styles/desktop.module.css';
import styles from './photos.module.css';

type Photo = {
  image: ImageMetadata;
  name: string;
  alt: string;
};

const photos: Photo[] = [
  {
    image: sunset,
    name: '31710024.jpg',
    alt: 'Silhouette of person with surfboard at sunset',
  },
  {
    image: redRock,
    name: '42740014.jpg',
    alt: 'Adam and Jesse at Red Rock Canyon',
  },
  { image: bike, name: 'MG_5236.jpg', alt: 'A fixed gear bike wheel' },
  {
    image: portrait,
    name: 'MG_6238.jpg',
    alt: 'Studio portrait of Sam Morrison (@SamTheCobra) at Syracuse University',
  },
  {
    image: chapel,
    name: 'MG_6372-1.jpg',
    alt: 'Vines on the side of Hendricks Chapel at Syracuse University',
  },
  {
    image: woods,
    name: 'MG_6712.jpg',
    alt: 'The sun peaking through the woods on a hike in Ithaca, NY',
  },
];

export default function PhotoGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const openPhoto = openIndex === null ? null : photos[openIndex];

  const close = useCallback(() => {
    setOpenIndex((index) => {
      if (index === null) {
        return index;
      }

      // Wait for React to remove the dialog before restoring focus.
      requestAnimationFrame(() => {
        triggerRefs.current[index]?.focus();
      });

      return null;
    });
  }, []);

  useEffect(() => {
    if (openIndex === null) {
      return;
    }

    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      event.preventDefault();
      close();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [close, openIndex]);

  return (
    <>
      <div className={desktop.desktop}>
        {photos.map((photo, index) => {
          const open = () => setOpenIndex(index);

          const controls: WindowControl[] = [
            { type: 'minimize', disabled: true },
            {
              type: 'maximize',
              onClick: open,
            },
            { type: 'close', disabled: true },
          ];

          return (
            <Window
              key={photo.name}
              icon="jpeg"
              title={photo.name}
              buttons={controls}
              className={`sm:max-w-2xl ${index % 2 === 1 ? desktop.stagger : ''}`}>
              <button
                ref={(element) => {
                  triggerRefs.current[index] = element;
                }}
                type="button"
                className={styles.thumbnail}
                aria-label={`Open ${photo.name}`}
                onClick={open}>
                <img
                  src={photo.image.src}
                  width={photo.image.width}
                  height={photo.image.height}
                  alt={photo.alt}
                />
              </button>
            </Window>
          );
        })}
      </div>
      {openPhoto ? (
        <div
          ref={dialogRef}
          className={styles.dialog}
          role="dialog"
          aria-modal="true"
          aria-label={openPhoto.name}
          tabIndex={-1}>
          <button
            type="button"
            className={styles.backdrop}
            aria-label="Close photo viewer"
            onClick={close}
          />
          <Window
            icon="jpeg"
            title={openPhoto.name}
            buttons={[
              { type: 'minimize', disabled: true },
              { type: 'restore', onClick: close },
              { type: 'close', onClick: close },
            ]}
            className={styles.viewer}>
            <img
              src={openPhoto.image.src}
              width={openPhoto.image.width}
              height={openPhoto.image.height}
              alt={openPhoto.alt}
              className="h-auto max-h-[80vh] w-full object-contain"
            />
          </Window>
        </div>
      ) : null}
    </>
  );
}
