import type { ImageMetadata } from 'astro';

import imtfImageiOS from '../assets/stuff/ismytrainfucked-ios.png';
import imtfImage from '../assets/stuff/ismytrainfucked-web.png';
import rabbitsayImg from '../assets/stuff/rabbitsay.png';
import rctbotImg from '../assets/stuff/rctbot.png';

export type ProjectLink = {
  href: string;
  label: string;
};

export type Project = {
  title: string;
  src: ImageMetadata;
  alt: string;
  url: ProjectLink;
  tech: string;
  slug: string;
};

export const projects: Project[] = [
  {
    title: 'RabbitSay',
    src: rabbitsayImg,
    alt: 'RabbitSay - ASCII art generator with rabbit character',
    url: { href: 'https://rabbitsay.wtf', label: 'rabbitsay.wtf' },
    tech: 'Rust',
    slug: 'rabbitsay',
  },
  {
    src: rctbotImg,
    title: 'Rollercoaster Tycoon Park Bot',
    alt: 'Rollercoaster Tycoon Park Bot - Bluesky bot that posts RCT content',
    url: {
      href: 'https://bsky.app/profile/rctpark.bsky.social',
      label: 'https://bsky.app/profile/rctpark.bsky.social',
    },
    tech: 'Go, Fly.io',
    slug: 'rctbot',
  },
  {
    src: imtfImage,
    title: 'Is My Train Fucked',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    url: { href: 'https://ismytrainfucked.com', label: 'ismytrainfucked.com' },
    tech: 'TypeScript, Next.js, CloudFlare Workers',
    slug: 'imtf-web',
  },
  {
    src: imtfImageiOS,
    title: 'Is My Train Fucked iOS',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    url: { href: 'https://ismytrainfucked.com/ios', label: 'ismytrainfucked.com/ios' },
    tech: 'Swift 6/Swift UI',
    slug: 'imtf-ios',
  },
];
