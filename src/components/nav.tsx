import NavButton from '@/components/navButton';
import Window, { type WindowControl } from '@/components/window';

const controls: WindowControl[] = [{ type: 'close', disabled: true }];

export default function Nav() {
  return (
    <nav>
      <Window icon="desktop" title="navigation.exe" buttons={controls}>
        <div className="flex flex-wrap justify-center gap-1">
          <NavButton href="/">Home</NavButton>
          <NavButton href="/about/">About Me</NavButton>
          <NavButton href="/stuff/">Projects</NavButton>
          <NavButton href="/blabbing/">Talks</NavButton>
          <NavButton href="/photos/">Photography</NavButton>
          <NavButton href="mailto:chris@becker.am">Email Me</NavButton>
          <NavButton>Blog</NavButton>
        </div>
      </Window>
    </nav>
  );
}
