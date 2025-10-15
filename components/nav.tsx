import NavButton from '@/components/navButton';
import Window from '@/components/window';
import type { WindowButton } from '@/components/windowButton';

interface Props {
  title?: string;
}

export default function Nav({ title = 'navigation.exe' }: Props) {
  const buttons: WindowButton[] = [{ type: 'close', disabled: true }];
  return (
    <nav>
      <Window icon="desktop" title={title} buttons={buttons}>
        <div className="flex flex-wrap justify-center gap-1">
          <NavButton text="Home" link="/" />
          <NavButton text="About Me" link="/about" />
          <NavButton text="Projects" link="/stuff" />
          <NavButton text="Talks" link="/blabbing" />
          <NavButton text="Photography" link="/photos" />
          <NavButton text="Email Me" link="mailto:chris@becker.am" />
          <NavButton disabled={true} text="Blog" />
        </div>
      </Window>
    </nav>
  );
}
