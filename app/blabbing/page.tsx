import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import Window from '@/components/window';

import decisionFatigueImage from './img/decision_fatigue.png';
import dishwasherMeetupImage from './img/dishwasher_alexa_meetup.png';
import historyOfTheInternetImage from './img/history_of_the_internet.png';
import isMyTrainFuckedImage from './img/is_my_train_fucked.png';
import theTerminalAndYouImage from './img/theterminalandyou.png';

export const metadata: Metadata = {
  title: 'Talks - Chris Becker',
  description: 'Occasionally people ask me to talk in front of them with visuals...',
};

type TalkLink = {
  text: string;
  href: string;
};

type Talk = {
  topic: string;
  location: string;
  links: TalkLink[];
  src: StaticImageData;
  alt: string;
};

const talks: Talk[] = [
  {
    topic: 'A Brief History of the Internet',
    location: "Betterment's #BetterDev",
    links: [
      {
        text: 'Youtube',
        href: 'https://www.youtube.com/watch?v=IThL1-OsvuQ&t=838s',
      },
      { text: 'Slides', href: '/talks/history_of_the_internet.pdf' },
    ],
    src: historyOfTheInternetImage,
    alt: "A Brief History of the Internet @ Betterment's #BetterDev",
  },
  {
    topic: 'Is My Train Fucked?',
    location: 'Hack && Tell',
    links: [
      {
        text: 'Github',
        href: 'https://github.com/hackandtell/wrapup/blob/master/nyc/round-38-wrapup.md#chris-becker---is-my-train-fucked',
      },
      { text: 'Slides', href: '/talks/is_my_train_fucked.pdf' },
    ],
    src: isMyTrainFuckedImage,
    alt: 'Is My Train Fucked? @ Hack && Tell',
  },
  {
    topic: 'The Dishwasher App',
    location: 'Amazon Alexa Meetup',
    links: [{ text: 'Slides', href: '/talks/dishwasher_alexa_meetup.pdf' }],
    src: dishwasherMeetupImage,
    alt: 'Amazon Alexa Meetup - The Dishwasher App',
  },
  {
    topic: 'Decision Fatigue',
    location: 'Warby Parker Lightning Talk Series',
    links: [{ text: 'Slides', href: '/talks/decision_fatigue.pdf' }],
    src: decisionFatigueImage,
    alt: 'Warby Parker Lightning Talk - Decision Fatigue',
  },
  {
    topic: 'The Terminal && You',
    location: 'Warby Parker Lightning Talk Series',
    links: [{ text: 'Youtube', href: 'https://www.youtube.com/watch?v=JJoFlTDEaV0' }],
    src: theTerminalAndYouImage,
    alt: 'Warby Parker Lightning Talk - The Terminal && You',
  },
];

function renderLinks(links: TalkLink[]) {
  if (!links) return null;

  return links.map((link, index) => (
    <span key={link.text}>
      <Link href={link.href} target="_blank" rel="noopener noreferrer">
        {link.text}
      </Link>
      {index < links.length - 1 && ', '}
    </span>
  ));
}

export default function Talks() {
  return (
    <div className="flex flex-col gap-2 pt-2">
      <div>
        <Window title="desc.exe">
          <h3>Talks, musings, blah blahs</h3>
          <p>Occasionally people ask me to talk in front of them with visuals.</p>
        </Window>
      </div>
      <div>
        <Window title="Talks.exe">
          <table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Location</th>
                <th>Links</th>
                <th>Preview</th>
              </tr>
            </thead>
            <tbody>
              {talks.map((talk) => (
                <tr className="text-wrap" key={talk.topic}>
                  <td>{talk.topic}</td>
                  <td>{talk.location}</td>
                  <td>{renderLinks(talk.links)}</td>
                  <td>
                    <Image src={talk.src} alt={talk.alt} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Window>
      </div>
    </div>
  );
}
