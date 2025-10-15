import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Window from '@/components/window';
import styles from '../../about/styles.module.css';
import { talks } from '../talks';

export async function generateStaticParams() {
  return talks.map((talk) => ({
    slug: talk.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const talk = talks.find((t) => t.slug === slug);

  if (!talk) {
    return {
      title: 'Talk Not Found - Chris Becker',
    };
  }

  return {
    title: `${talk.topic} - Chris Becker`,
    description: talk.alt,
  };
}

export default async function Talk({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const talk = talks.find((t) => t.slug === slug);

  if (!talk) {
    notFound();
  }

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <Window
        icon="png"
        title={`${talk.topic.replaceAll(' ', '_').toLocaleLowerCase()}.jpeg`}
        extraWindowClasses="sm:max-w-xl">
        <Image src={talk.src} alt={talk.alt} />
      </Window>
      <Window
        icon="notepad"
        title={`${talk.topic.replaceAll(' ', '_').toLocaleLowerCase()}.txt - Notepad`}
        extraWindowClasses="sm:max-w-xl">
        <div className={styles.notepad}>
          <p className="pb-2 text-sm/4">📝 {talk.topic}</p>
          <p className="pb-2 text-sm/4">📍 {talk.location}</p>
          <p className="pb-1 text-sm/4">🌐 Links:</p>
          <ul className="text-sm/4 pl-6 list-disc inside">
            {talk.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Window>
    </div>
  );
}
