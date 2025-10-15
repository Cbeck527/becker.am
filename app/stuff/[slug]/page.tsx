import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Window from '@/components/window';
import { projects } from '../projects';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found - Chris Becker',
    };
  }

  return {
    title: `${project.title} - Chris Becker`,
    description: project.alt,
  };
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }
  return (
    <div className="flex flex-col gap-2 pt-2">
      <Window
        title={`${project.title.replaceAll(' ', '_').toLocaleLowerCase()}.exe`}
        extraWindowClasses="sm:max-w-xl">
        <div className="flex flex-col gap-2 pt-2">
          <div>
            <table className="min-w-full">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>URL(s)</th>
                  <th>Tech</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{project.title}</td>
                  <td>{project.url}</td>
                  <td>{project.tech}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <Link href={`/${project.slug}`}>
              <Image src={project.src} alt={project.alt} />
            </Link>
          </div>
        </div>
      </Window>
    </div>
  );
}
