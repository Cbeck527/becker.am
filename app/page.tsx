import type { Metadata } from 'next';
import Image from 'next/image';
import Cmd from '@/components/cmd';
import Socials from '@/components/socials';
import Window from '@/components/window';
import ProfileImage from './mebw.jpg';

export const metadata: Metadata = {
  title: 'Chris Becker',
  description: 'Chris Becker',
};

export default function Home() {
  return (
    <div className="flex flex-col gap-2 pt-2">
      <div>
        <Cmd>
          <p>
            Microsoft(R) Windows 98
            <br />
            (C)Copyright Microsoft Corp 1981-1998.
          </p>
          <br />
          C:\WINDOWS\SYSTEM32&gt; CHRIS_BECKER.EXE
          <br />🖥 Infrastructure @ Ro
          <br />📸 Photographer
          <br />🐶 Dog dad
          <br />🔧 Tinkerer
          <br />📍 PHL
          <br />🔐 70FA 7961 EA5F 66A9
        </Cmd>
      </div>
      <div>
        <Socials />
      </div>
      <div>
        <Window title="chris_becker.jpeg">
          <Image
            src={ProfileImage}
            alt="A portrait of me, Chris becker, in black-and-white shot on film"
          />
        </Window>
      </div>
    </div>
  );
}
