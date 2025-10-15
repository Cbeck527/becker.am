import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Window from '@/components/window';
import { talks } from './talks';

export const metadata: Metadata = {
  title: 'Talks - Chris Becker',
  description: 'Occasionally people ask me to talk in front of them with visuals...',
};

export default function Talks() {
  return (
    <div className="flex flex-col gap-2 pt-2">
      <div>
        <Window title="desc.exe">
          <h3>Talks, musings, blah blahs</h3>
          <p>
            Occasionally people ask me to talk in front of them with visuals. Click the image for
            more information about the talk.
          </p>
        </Window>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        {talks.map((talk) => (
          <div key={talk.slug}>
            <Window
              icon="wm"
              title={`${talk.topic.replaceAll(' ', '_').toLocaleLowerCase()}.exe`}
              extraWindowClasses="sm:max-w-xl">
              <div className="flex flex-col gap-2 pt-2">
                <div>
                  <Link href={`/blabbing/${talk.slug}`}>
                    <Image src={talk.src} alt={talk.alt} />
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
