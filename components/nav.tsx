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
          <NavButton kind="internal" text="Home" href="/" />
          <NavButton kind="internal" text="About Me" href="/about/" />
          <NavButton kind="internal" text="Projects" href="/stuff/" />
          <NavButton kind="internal" text="Talks" href="/blabbing/" />
          <NavButton kind="internal" text="Photography" href="/photos/" />
          <NavButton kind="external" text="Email Me" href="mailto:chris@becker.am" />
          <NavButton kind="disabled" text="Blog" />
        </div>
      </Window>
    </nav>
  );
}
