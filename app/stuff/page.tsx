import type { Metadata } from 'next';
import Image from 'next/image';
import Window from '@/components/window';

import imtfImage from './img/ismytrainfucked.png';
import rabbitsayImg from './img/rabbitsay.png';

export const metadata: Metadata = {
  title: 'Projects - Chris Becker',
  description: 'Given enough time and coffee, software appears...',
};

const projects = [
  {
    src: rabbitsayImg,
    title: 'RabbitSay',
    alt: 'RabbitSay - ASCII art generator with rabbit character',
    description: (
      <p>
        <a href="http://www.rabbitsay.wtf/">rabbitsay.wtf</a>
        <br />
        Rust
      </p>
    ),
  },
  {
    src: rabbitsayImg, // TODO: Add proper RCT bot image
    title: 'Rollercoaster Tycoon Park Bot',
    alt: 'Rollercoaster Tycoon Park Bot - Bluesky bot that posts RCT content',
    description: (
      <p>
        <a href="https://bsky.app/profile/rctpark.bsky.social">bsky.app/rctpark</a>
        <br />
        Go
      </p>
    ),
  },
  {
    src: imtfImage,
    title: 'Is My Train Fucked',
    alt: 'Is My Train Fucked - Real-time NYC subway status checker',
    description: (
      <p>
        <a href="http://ismytrainfucked.com">ismytrainfucked.com</a>
        <br />
        Python, Lambda, S3
      </p>
    ),
  },
];

export default function Projects() {
  return (
    <div className="flex flex-col gap-2 pt-2">
      <div>
        <Window title="desc.exe">
          <h3>Projects, stuff, etc.</h3>
          <p>Given enough time and coffee, software appears.</p>
        </Window>
      </div>
      <div>
        <Window title="Projects.exe">
          <table>
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Version</th>
                <th>Image</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.title}>
                  <td>{project.title}</td>
                  <td>{project.description}</td>
                  <td>
                    <Image src={project.src} alt={project.alt} />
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
