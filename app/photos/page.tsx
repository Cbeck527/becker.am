import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Window from '@/components/window';

import img1 from './img/31710024.jpg';
import img2 from './img/42740014.jpg';
import img3 from './img/MG_5236.jpg';
import img4 from './img/MG_6238.jpg';
import img5 from './img/MG_6372-1.jpg';
import img6 from './img/MG_6712.jpg';

export const metadata: Metadata = {
  title: 'Photos - Chris Becker',
  description: 'A small selection of my favorite photos...',
};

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
  return (
    <div className="flex flex-col gap-2 pt-2">
      {images.map((image) => (
        <div key={image.title}>
          <Window title={image.title}>
            <Image src={image.src} alt={image.alt} />
          </Window>
        </div>
      ))}
    </div>
  );
}
