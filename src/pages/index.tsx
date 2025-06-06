import Image from "next/image";
import ProfileImage from "./mebw.jpg";
import Window from "@/components/window";
import Cmd from "@/components/cmd";
import Socials from "@/components/socials";

export default function Home() {
  return (
    <>
      <div className="grid grid-rows-auto content-center w-full gap-1 md:w-fit md:gap-6">
        <Cmd>
          <p>
            Microsoft(R) Windows 98
            <br />
            (C)Copyright Microsoft Corp 1981-1998.
          </p>
          <br />
          C:\WINDOWS\SYSTEM32&gt; CHRIS_BECKER.EXE
          <br />
          🖥 Infrastructure @ Ro
          <br />
          📸 Photographer
          <br />
          🐶 Dog dad
          <br />
          🔧 Tinkerer
          <br />
          📍 PHL
          <br />
          🔐 70FA 7961 EA5F 66A9
        </Cmd>
        <Socials extraWindowClasses="justify-self-center" />
      </div>
      <Window title="chris_becker.jpeg" extraWindowClasses="md:max-w-120">
        <Image
          src={ProfileImage}
          alt="A portrait of me, Chris becker, in black-and-white shot on film"
        />
      </Window>
    </>
  );
}
