import Image from "next/image";
import Window from "@/components/window";

import imtfImage from "@/images/projects/ismytrainfucked.png";
import rabbitsayImg from "@/images/projects/rabbitsay.png";

const projects = [
  {
    src: rabbitsayImg,
    title: "RabbitSay",
    alt: "RabbitSay - ASCII art generator with rabbit character",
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
    title: "Rollercoaster Tycoon Park Bot",
    alt: "Rollercoaster Tycoon Park Bot - Bluesky bot that posts RCT content",
    description: (
      <p>
        <a href="https://bsky.app/profile/rctpark.bsky.social">
          bsky.app/rctpark
        </a>
        <br />
        Go
      </p>
    ),
  },
  {
    src: imtfImage,
    title: "Is My Train Fucked",
    alt: "Is My Train Fucked - Real-time NYC subway status checker",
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
    <div className="flex flex-wrap gap-1 md:gap-3">
      <Window title="desc.exe">
        <h3>Projects, stuff, etc.</h3>
        <p>Given enough time and coffee, software appears.</p>
      </Window>
      <div className="md:w-3/4">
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
