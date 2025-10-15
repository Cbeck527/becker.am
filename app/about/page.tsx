import type { Metadata } from 'next';
import Image from 'next/image';
import Window from '@/components/window';
import CBWA from './cbwa.png';
import CV from './components/cv';
import styles from './styles.module.css';

export const metadata: Metadata = {
  title: 'About - Chris Becker',
  description: 'A small bit about me...',
};

export default function About() {
  return (
    <div className="flex flex-col gap-2 pt-2 sm:grid sm:grid-cols-[auto_1fr] sm:gap-4">
      <CV />
      <div className="flex flex-col gap-2 sm:gap-4">
        <div className="sm:max-w-lg">
          <Window icon="notepad" title="bio.txt - Notepad">
            <div className={styles.notepad}>
              <p className="pb-2 text-sm/4">Hey There—</p>
              <p className="pb-2 text-sm/4">
                I&apos;m currently a Staff Infrastructure Engineer at <a href="https://ro.co">Ro</a>.
              </p>
              <p className="pb-2 text-sm/4">
                After finishing my undergraduate degree at Syracuse University in 2013 I moved to New
                York City to start my career in technology.
              </p>
              <p className="pb-2 text-sm/4">
                Currently I&apos;m a member of a small team that manages the development
                infrastructure, cloud instances, and dev tooling at Ro.
              </p>
              <p className="text-sm/4">
                In my personal time, I like to take photos, build silly and profane apps, and give
                talks at local meetups. I enjoy working on passionate teams and breathing life into
                wacky ideas. I love to combine technical and creative minds to see what can be built.
              </p>
            </div>
          </Window>
        </div>
        <div className="sm:max-w-md">
          <Window icon="gif" title="chris_becker.gif">
            <Image src={CBWA} alt="1998-style word art that says Chris Becker" />
          </Window>
        </div>
      </div>
    </div>
  );
}
