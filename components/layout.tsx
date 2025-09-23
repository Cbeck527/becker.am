import Head from 'next/head';
import Nav from '@/components/nav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Chris Becker</title>
        <meta property="og:title" content="Chris Becker" key="title" />
      </Head>
      <div className="grid grid-rows-auto gap-3 m-3 md:gap-6 md:m-10">
        <Nav />
        <main className="flex flex-wrap gap-1 md:gap-4">{children}</main>
      </div>
    </>
  );
}
