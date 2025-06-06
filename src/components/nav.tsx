import NavButton from "@/components/navButton";
import Window from "@/components/window";

interface Props {
  title?: string;
}

export default function Nav({ title = "navigation.exe" }: Props) {
  return (
    <>
      <nav>
        <Window title={title}>
          <div className="flex flex-wrap gap-1 justify-center">
            <NavButton text="Home" link="/" />
            <NavButton text="About Me" link="/about" />
            <NavButton text="Photography" link="/photos" />
            <NavButton text="Projects" link="/stuff" />
            <NavButton text="Talks" link="/blabbing" />
            <NavButton text="Email Me" link="mailto:chris@becker.am" />
            <NavButton disabled={true} text="Blog" />
          </div>
        </Window>
      </nav>
    </>
  );
}
