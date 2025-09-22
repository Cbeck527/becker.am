import Image from "next/image";
import Link from "next/link";
import Window from "@/components/window";

import bluesky from "../images/socials/bluesky.svg";
import github from "../images/socials/github.svg";
import linkedin from "../images/socials/linkedin.svg";
import mastodon from "../images/socials/mastodon.svg";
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
    link: "https://bsky.app/profile/becker.am",
    alt: "Chris Becker on Bluesky",
    name: "Bluesky",
  },
  {
    src: github,
    link: "https://github.com/Cbeck527/",
    alt: "Chris Becker's GitHub profile",
    name: "GitHub",
  },
  // { src: twitter, link: "https://twitter.com/cbeck527", alt: "Chris Becker on Twitter", name: "Twitter" },
  {
    src: linkedin,
    link: "https://www.linkedin.com/in/christophermbecker/",
    alt: "Chris Becker on LinkedIn",
    name: "LinkedIn",
  },
  {
    src: mastodon,
    link: "https://becker.pizza/@chris",
    alt: "Chris Becker on Mastodon",
    name: "Mastodon",
  },
];

interface Props {
  extraWindowClasses?: string;
}

export default function Socials({ extraWindowClasses }: Props) {
  return (
    <Window
      title="socials.exe"
      extraWindowClasses={extraWindowClasses}
      extraWindowBodyClasses="flex gap-4 justify-around md:justify-between"
    >
      {SOCIAL_LINKS.map((social) => (
        <Link key={social.name} href={social.link} target="_blank">
          <Image src={social.src} alt={social.alt} className="min-w-10" />
        </Link>
      ))}
    </Window>
  );
}
