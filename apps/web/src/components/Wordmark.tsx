import Link from 'next/link';

interface WordmarkProps {
  compact?: boolean;
  href?: string;
}

export function Wordmark({ compact = false, href = '/' }: WordmarkProps) {
  return (
    <Link
      className={`wordmark${compact ? ' wordmark--compact' : ''}`}
      href={href}
    >
      <span className="wordmark__mark" aria-hidden="true">
        V/
      </span>
      <span className="wordmark__name">Vinny Codes</span>
    </Link>
  );
}
