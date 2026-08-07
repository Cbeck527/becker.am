import type { ImageMetadata } from 'astro';

import imtfIosImage from '@/assets/stuff/ismytrainfucked-ios.png';
import imtfImage from '@/assets/stuff/ismytrainfucked-web.png';
import rabbitsayImage from '@/assets/stuff/rabbitsay.png';
import rctbotImage from '@/assets/stuff/rctbot.png';

type Project = {
  title: string;
  image: ImageMetadata;
  alt: string;
  link: {
    href: string;
    label: string;
  };
  tech: string;
  slug: string;
};

export const projects: Project[] = [
  {
    title: 'RabbitSay',
    image: rabbitsayImage,
    alt: 'RabbitSay - ASCII art generator with rabbit character',
    link: { href: 'https://rabbitsay.wtf', label: 'rabbitsay.wtf' },
    tech: 'Rust',
    slug: 'rabbitsay',
  },
  {
    image: rctbotImage,
    title: 'Rollercoaster Tycoon Park Bot',
    alt: 'Rollercoaster Tycoon Park Bot - Bluesky bot that posts RCT content',
    link: {
      href: 'https://bsky.app/profile/rctpark.bsky.social',
      label: 'https://bsky.app/profile/rctpark.bsky.social',
    },
    tech: 'Go, Fly.io',
    slug: 'rctbot',
  },
  {
    image: imtfImage,
    title: 'Is My Train Fucked',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    link: { href: 'https://ismytrainfucked.com', label: 'ismytrainfucked.com' },
    tech: 'TypeScript, Next.js, CloudFlare Workers',
    slug: 'imtf-web',
  },
  {
    image: imtfIosImage,
    title: 'Is My Train Fucked iOS',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    link: { href: 'https://ismytrainfucked.com/ios', label: 'ismytrainfucked.com/ios' },
    tech: 'Swift 6/Swift UI',
    slug: 'imtf-ios',
  },
];
