import type { Metadata } from 'next';
import Nav from '@/components/nav';

import '98.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Chris Becker',
  description: 'Chris Becker',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="p-2">
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
