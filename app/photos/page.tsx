'use client';

import Image, { type StaticImageData } from 'next/image';
import { useState } from 'react';
import Window from '@/components/window';
import type { WindowButton } from '@/components/windowButton';

import img1 from './img/31710024.jpg';
import img2 from './img/42740014.jpg';
import img3 from './img/MG_5236.jpg';
import img4 from './img/MG_6238.jpg';
import img5 from './img/MG_6372-1.jpg';
import img6 from './img/MG_6712.jpg';

type Photo = {
  src: StaticImageData;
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

  return (
    <>
      {maximizedIndex !== null && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setMaximizedIndex(null)} />
      )}
      <div className="flex flex-wrap gap-2 pt-2 items-center">
        {images.map((image, index) => {
          const isMaximized = maximizedIndex === index;
          const toggleMaximize = () => setMaximizedIndex(isMaximized ? null : index);

          const buttons: WindowButton[] = [
            { type: 'minimize', disabled: true },
            {
              type: isMaximized ? 'restore' : 'maximize',
              disabled: false,
              onClick: toggleMaximize,
            },
            { type: 'close', disabled: true },
          ];

          return (
            <div key={image.title}>
              <Window
                icon="jpeg"
                title={image.title}
                buttons={buttons}
                extraWindowClasses={
                  isMaximized
                    ? 'fixed top-1/4 left-1/4 -translate-x-1/4 -translate-y-1/4 z-50 w-[95vw] h-[95vh] max-w-none m-0'
                    : 'sm:max-w-2xl'
                }>
                <div
                  onClick={() => setMaximizedIndex(isMaximized ? null : index)}
                  className="cursor-pointer">
                  <Image src={image.src} alt={image.alt} />
                </div>
              </Window>
            </div>
          );
        })}
      </div>
    </>
  );
}
