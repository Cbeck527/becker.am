import Image from 'next/image';
import Window from '@/components/window';

import bluesky from './social-icons/bluesky.svg';
import github from './social-icons/github.svg';
import linkedin from './social-icons/linkedin.svg';
import mastodon from './social-icons/mastodon.svg';

// boo, twitter :(
// import twitter from "../images/socials/twitter.svg";

interface SocialLink {
  src: string;
  link: string;
  alt: string;
  name: string;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    src: bluesky,
    link: 'https://bsky.app/profile/becker.am',
    alt: 'Chris Becker on Bluesky',
    name: 'Bluesky',
  },
  {
    src: github,
    link: 'https://github.com/Cbeck527/',
    alt: "Chris Becker's GitHub profile",
    name: 'GitHub',
  },
  // { src: twitter, link: "https://twitter.com/cbeck527", alt: "Chris Becker on Twitter", name: "Twitter" },
  {
    src: linkedin,
    link: 'https://www.linkedin.com/in/christophermbecker/',
    alt: 'Chris Becker on LinkedIn',
    name: 'LinkedIn',
  },
  {
    src: mastodon,
    link: 'https://becker.pizza/@chris',
    alt: 'Chris Becker on Mastodon',
    name: 'Mastodon',
  },
];

interface Props {
  extraWindowClasses?: string;
}

export default function Socials({ extraWindowClasses }: Props) {
  return (
    <Window
      icon="world"
      title="socials.exe"
      extraWindowClasses={extraWindowClasses}
      extraWindowBodyClasses="flex justify-around sm:gap-6">
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.name}
          href={social.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.alt}>
          <Image src={social.src} alt={social.alt} className="min-w-10" />
        </a>
      ))}
    </Window>
  );
}
