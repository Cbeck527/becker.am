import Nav from '@/components/nav';

import '98.css';
import './globals.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="p-2 sm:p-4">
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
