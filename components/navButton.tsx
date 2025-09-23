'use client';

import Link from 'next/link';

interface Props {
  text: string;
  link?: string;
  disabled?: boolean;
}

export default function NavButton({ text, link = '', disabled = false }: Props) {
  const buttonContent = <div className="p-2 md:p-1">{text}</div>;

  // For disabled buttons or buttons without links
  if (disabled || !link) {
    return (
      <button type="button" disabled={disabled}>
        {buttonContent}
      </button>
    );
  }

  // For external links (mailto, http, https)
  if (link.startsWith('mailto:') || link.startsWith('http')) {
    return (
      <button
        type="button"
        onClick={() => {
          window.location.href = link;
        }}>
        {buttonContent}
      </button>
    );
  }

  // For internal navigation
  return (
    <Link href={link} passHref legacyBehavior>
      <button type="button">{buttonContent}</button>
    </Link>
  );
}
