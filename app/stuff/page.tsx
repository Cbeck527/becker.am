import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Window from '@/components/window';
import { projects } from './projects';

export const metadata: Metadata = {
  title: 'Projects - Chris Becker',
  description: 'Given enough time and coffee, software appears...',
};

export default function Projects() {
  return (
    <div className="flex flex-col gap-2 pt-2">
      <div>
        <Window title="stuff.exe">
          <h3>Projects, stuff, etc.</h3>
          <p>
            Given enough time and coffee, software appears. Click the image for more information
            about the project.
          </p>
        </Window>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        {projects.map((project) => (
          <div key={project.title}>
            <Window
              icon="package"
              title={`${project.title.replaceAll(' ', '_').toLocaleLowerCase()}.exe`}
              extraWindowClasses="sm:max-w-xl">
              <div className="flex flex-col gap-2 pt-2">
                <div>
                  <Link href={`/stuff/${project.slug}`}>
                    <Image src={project.src} alt={project.alt} />
                  </Link>
                </div>
              </div>
            </Window>
          </div>
        ))}
      </div>
    </div>
  );
}
