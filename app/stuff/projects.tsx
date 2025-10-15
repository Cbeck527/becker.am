import Link from 'next/link';
import imtfImage from './img/ismytrainfucked-web.png';
import imtfImageiOS from './img/ismytrainfucked-ios.png';
import rabbitsayImg from './img/rabbitsay.png';
import rctbotImg from './img/rctbot.png';

export const projects = [
  {
    title: 'RabbitSay',
    src: rabbitsayImg,
    alt: 'RabbitSay - ASCII art generator with rabbit character',
    url: (
      <Link href="https://rabbitsay.wtf" target="_blank">
        rabbitsay.wtf
      </Link>
    ),
    tech: 'Rust',
    slug: 'rabbitsay',
  },
  {
    src: rctbotImg,
    title: 'Rollercoaster Tycoon Park Bot',
    alt: 'Rollercoaster Tycoon Park Bot - Bluesky bot that posts RCT content',
    url: (
      <Link href="https://bsky.app/profile/rctpark.bsky.social" target="_blank">
        https://bsky.app/profile/rctpark.bsky.social
      </Link>
    ),
    tech: 'Go, Fly.io',
    slug: 'rctbot',
  },
  {
    src: imtfImage,
    title: 'Is My Train Fucked',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    url: (
      <Link href="https://ismytrainfucked.com" target="_blank">
        ismytrainfucked.com
      </Link>
    ),
    tech: 'TypeScript, Next.js, CloudFlare Workers',
    slug: 'imtf-web',
  },
  {
    src: imtfImageiOS,
    title: 'Is My Train Fucked iOS',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    url: (
      <Link href="https://ismytrainfucked.com/ios" target="_blank">
        ismytrainfucked.com/ios
      </Link>
    ),
    tech: 'Swift 6/Swift UI',
    slug: 'imtf-ios',
  },
];
