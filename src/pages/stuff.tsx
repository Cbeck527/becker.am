import Image from "next/image";
import Window from "@/components/window";

import controlcImage from "@/images/projects/controlc.png";
import dishesImage from "@/images/projects/dishes.png";
import imtfImage from "@/images/projects/ismytrainfucked.png";
import rabbitsayImg from "@/images/projects/rabbitsay.png";

const projects = [
  {
    src: controlcImage,
    title: "Control-C",
    alt: "Silhouette of person with surfboard at sunset",
    description: (
      <p>
        <a href="http://www.controlc.fm">controlc.fm</a>
        <br />
        Logic Pro X
      </p>
    ),
  },
  {
    src: dishesImage,
    title: "Dishes.io",
    alt: "Silhouette of person with surfboard at sunset",
    description: (
      <p>
        <a href="http://www.dishes.io">dishes.io</a>
        <br />
        Python, AWS Alexa
      </p>
    ),
  },
  {
    src: imtfImage,
    title: "Is My Train Fucked",
    alt: "Silhouette of person with surfboard at sunset",
    description: (
      <p>
        <a href="http://ismytrainfucked.com">ismytrainfucked.com</a>
        <br />
        Python, Lambda, S3
      </p>
    ),
  },
  {
    src: rabbitsayImg,
    title: "RabbitSay",
    alt: "Silhouette of person with surfboard at sunset",
    description: (
      <p>
        <a href="http://www.rabbitsay.wtf/">rabbitsay.wtf</a>
        <br />
        Python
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
