import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Window from '@/components/window';
import styles from '../../about/styles.module.css';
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
    <div className="flex flex-wrap gap-2 pt-2">
      <Window
        icon="png"
        title={`${project.title.replaceAll(' ', '_').toLowerCase()}.jpeg`}
        extraWindowClasses="sm:max-w-xl">
        <Image src={project.src} alt={project.alt} />
      </Window>
      <Window
        icon="notepad"
        title={`${project.title.replaceAll(' ', '_').toLowerCase()}.txt - Notepad`}
        extraWindowClasses="sm:max-w-xl">
        <div className={styles.notepad}>
          <p className="pb-2 text-sm/4">💽 {project.title}</p>
          <p className="pb-2 text-sm/4">
            🌐{' '}
            <a href={project.url.href} target="_blank" rel="noopener noreferrer">
              {project.url.label}
            </a>
          </p>
          <p className="pb-2 text-sm/4">🔧 {project.tech}</p>
        </div>
      </Window>
    </div>
  );
}
