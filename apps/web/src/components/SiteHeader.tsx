import { ActionLink } from './ActionLink';
import { Wordmark } from './Wordmark';

interface NavigationItem {
  label: string;
  href: string;
}

interface SiteHeaderProps {
  navigation?: NavigationItem[];
  contactHref?: string;
}

const defaultNavigation = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export function SiteHeader({
  navigation = defaultNavigation,
  contactHref = 'mailto:vincenyamu@gmail.com',
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Wordmark />
      <nav aria-label="Primary navigation">
        <ul>
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <ActionLink href={contactHref} variant="secondary" size="small">
        Say hello
      </ActionLink>
    </header>
  );
}
