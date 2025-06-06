import Image from "next/image";
import Link from "next/link";
import Window from "@/components/window";

import decisionFatigueImage from "@/images/talks/decision_fatigue.png";
import dishwasherMeetupImage from "@/images/talks/dishwasher_alexa_meetup.png";
import historyOfTheInternetImage from "@/images/talks/history_of_the_internet.png";
import isMyTrainFuckedImage from "@/images/talks/is_my_train_fucked.png";
import theTerminalAndYouImage from "@/images/talks/theterminalandyou.png";

const talks = [
  {
    topic: "A Brief History of the Internet",
    location: "Betterment's #BetterDev",
    links: {
      Youtube: "https://www.youtube.com/watch?v=IThL1-OsvuQ&t=838s",
      Slides: "foo.pdf",
    },
    src: historyOfTheInternetImage,
    alt: "A Brief History of the Internet @ Betterment's #BetterDev",
  },
  {
    topic: "Is My Train Fucked?",
    location: "Hack && Tell",
    links: {
      Github:
        "https://github.com/hackandtell/wrapup/blob/master/nyc/round-38-wrapup.md#chris-becker---is-my-train-fucked",
      Slides: "foo.pdf",
    },
    src: isMyTrainFuckedImage,
    alt: "Is My Train Fucked? @ Hack && Tell",
  },
  {
    topic: "The Dishwasher App",
    location: "Amazon Alexa Meetup",
    links: { Slides: "foo.pdf" },
    src: dishwasherMeetupImage,
    alt: "Amazon Alexa Meetup - The Dishwasher App",
  },
  {
    topic: "Decision Fatigue",
    location: "Warby Parker Lightning Talk Series",
    links: { Slides: "foo.pdf" },
    src: decisionFatigueImage,
    alt: "Warby Parker Lightning Talk - Decision Fatigue",
  },
  {
    topic: "The Terminal && You",
    location: "Warby Parker Lightning Talk Series",
    links: { Youtube: "https://www.youtube.com/watch?v=JJoFlTDEaV0" },
    src: theTerminalAndYouImage,
    alt: "Warby Parker Lightning Talk - The Terminal && You",
  },
];

function renderLinks(links: Record<string, string | undefined>) {
  if (!links) return null;

  return Object.entries(links)
    .filter(([, url]) => url !== undefined)
    .map(([label, url], index, filteredEntries) => (
      <span key={label}>
        <Link href={url!} target="_blank" rel="noopener noreferrer">
          {label}
        </Link>
        {index < filteredEntries.length - 1 && ", "}
      </span>
    ));
}

export default function Talks() {
  return (
    <div className="flex flex-wrap gap-1 md:gap-3">
      <Window title="desc.exe">
        <h3>Talks, musings, blah blahs</h3>
        <p>Occasionally people ask me to talk in front of them with visuals.</p>
      </Window>
      <div className="md:w-3/4">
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
              {talks.map((talk, index) => (
                <tr className="text-wrap" key={index}>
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
