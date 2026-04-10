import type { ImageMetadata } from 'astro';

import decisionFatigueImage from '../assets/blabbing/decision_fatigue.png';
import dishwasherMeetupImage from '../assets/blabbing/dishwasher_alexa_meetup.png';
import historyOfTheInternetImage from '../assets/blabbing/history_of_the_internet.png';
import isMyTrainFuckedImage from '../assets/blabbing/is_my_train_fucked.png';
import theTerminalAndYouImage from '../assets/blabbing/theterminalandyou.png';

export type TalkLink = {
  text: string;
  href: string;
};

export type Talk = {
  slug: string;
  topic: string;
  location: string;
  links: TalkLink[];
  src: ImageMetadata;
  alt: string;
};

export const talks: Talk[] = [
  {
    slug: 'history-of-the-internet',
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
    slug: 'is-my-train-fucked',
    topic: 'Is My Train Fucked?',
    location: 'Hack && Tell NYC',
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
    slug: 'dishwasher-app',
    topic: 'The Dishwasher App',
    location: 'Amazon Alexa Meetup',
    links: [{ text: 'Slides', href: '/talks/dishwasher_alexa_meetup.pdf' }],
    src: dishwasherMeetupImage,
    alt: 'Amazon Alexa Meetup - The Dishwasher App',
  },
  {
    slug: 'decision-fatigue',
    topic: 'Decision Fatigue',
    location: 'Warby Parker Lightning Talk Series',
    links: [{ text: 'Slides', href: '/talks/decision_fatigue.pdf' }],
    src: decisionFatigueImage,
    alt: 'Warby Parker Lightning Talk - Decision Fatigue',
  },
  {
    slug: 'terminal-and-you',
    topic: 'The Terminal && You',
    location: 'Warby Parker Lightning Talk Series',
    links: [{ text: 'Youtube', href: 'https://www.youtube.com/watch?v=JJoFlTDEaV0' }],
    src: theTerminalAndYouImage,
    alt: 'Warby Parker Lightning Talk - The Terminal && You',
  },
];
