import Image from "next/image";
import Link from "next/link";
import Window from "@/components/window";

import bluesky from "../images/socials/bluesky.svg";
import github from "../images/socials/github.svg";
import linkedin from "../images/socials/linkedin.svg";
import mastodon from "../images/socials/mastodon.svg";
// boo, twitter :(
// import twitter from "../images/socials/twitter.svg";

interface Props {
  extraWindowClasses?: string;
}

export default function Socials({ extraWindowClasses }: Props) {
  const socials = [
    {
      src: bluesky,
      link: "https://bsky.app/profile/becker.am",
    },
    {
      src: github,
      link: "https://github.com/Cbeck527/",
    },
    // { src: twitter, link: "https://twitter.com/cbeck527" },
    {
      src: linkedin,
      link: "https://www.linkedin.com/in/christophermbecker/",
    },
    {
      src: mastodon,
      link: "https://becker.pizza/@chris",
    },
  ].map((image) => (
    <Link key={new URL(image.link).hostname} href={image.link} target="_blank">
      <Image src={image.src} alt="Link to foo" className="min-w-10" />
    </Link>
  ));
  return (
    <Window
      title="socials.exe"
      extraWindowClasses={extraWindowClasses}
      extraWindowBodyClasses="flex gap-4 justify-around md:justify-between"
    >
      {socials}
    </Window>
  );
}
