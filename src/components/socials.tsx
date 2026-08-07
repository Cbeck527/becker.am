import type { ImageMetadata } from 'astro';
import Window from '@/components/window';

import bluesky from './social-icons/bluesky.svg';
import github from './social-icons/github.svg';
import linkedin from './social-icons/linkedin.svg';
import mastodon from './social-icons/mastodon.svg';

interface Social {
  image: ImageMetadata;
  href: string;
  label: string;
}

const socials: Social[] = [
  {
    image: bluesky,
    href: 'https://bsky.app/profile/becker.am',
    label: 'Chris Becker on Bluesky',
  },
  {
    image: github,
    href: 'https://github.com/Cbeck527/',
    label: "Chris Becker's GitHub profile",
  },
  {
    image: linkedin,
    href: 'https://www.linkedin.com/in/christophermbecker/',
    label: 'Chris Becker on LinkedIn',
  },
  {
    image: mastodon,
    href: 'https://social.lol/@chrisbecker',
    label: 'Chris Becker on Mastodon',
  },
];

export default function Socials() {
  return (
    <Window icon="world" title="socials.exe" bodyClassName="flex justify-around sm:gap-6">
      {socials.map((social) => (
        <a
          key={social.href}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}>
          <img
            src={social.image.src}
            width={social.image.width}
            height={social.image.height}
            alt={social.label}
            className="min-w-10"
          />
        </a>
      ))}
    </Window>
  );
}
