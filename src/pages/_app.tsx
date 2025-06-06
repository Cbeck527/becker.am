import localFont from "next/font/local";
import type { AppProps } from "next/app";
import Layout from "@/components/layout";

import "98.css";
import "@/styles/global.css";

const msW98UI = localFont({
  src: [
    {
      path: "../styles/fonts/MSW98UI-Regular.woff",
      weight: "normal",
    },
    {
      path: "../styles/fonts/MSW98UI-Bold.woff",
      weight: "bold",
    },
  ],
  variable: "--cmd",
  fallback: ["Arial"],
});

export default function BeckerDotAm({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        button,
        label,
        input,
        legend,
        textarea,
        select,
        option,
        table,
        ul.tree-view,
        .window,
        .title-bar,
        li[role="tab"] {
          font-family: ${msW98UI.style.fontFamily};
          -webkit-font-smoothing: none;
          -moz-osx-font-smoothing: grayscale;
          font-size: 12px;
        }
      `}</style>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
