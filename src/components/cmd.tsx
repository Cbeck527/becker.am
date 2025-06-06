import localFont from "next/font/local";

import Window from "@/components/window";
import styles from "../styles/styles.module.css";

const defaultTitle = "MS-DOS Prompt";
const cmdFont = localFont({
  src: "../styles/fonts/PerfectDOSVGA437Win.woff",
  variable: "--cmd",
});

interface Props {
  title?: string;
  children: React.ReactNode;

  extraWindowClasses?: string;
}

export default function Cmd({
  title = defaultTitle,
  children,
  extraWindowClasses,
}: Props) {
  const extraWindowBodyClasses = [
    styles.cmd,
    cmdFont.variable,
    "bg-black",
    "text-stone-300",
    "md:min-w-175",
  ].join(" ");

  return (
    <Window
      title={title}
      extraWindowClasses={extraWindowClasses}
      extraWindowBodyClasses={extraWindowBodyClasses}
    >
      {children}
    </Window>
  );
}
