import type { NavigationItem, SiteSettings } from '@/types/content';

interface HeaderProps {
  activeId?: NavigationItem['id'];
  site: SiteSettings;
}

export function Header({ activeId, site }: HeaderProps) {
  return (
    <header className="portfolio-header">
      <div className="portfolio-header__frame">
        <a
          className="portfolio-header__brand"
          href="#home"
          aria-label={`${site.name}, home`}
        >
          <span aria-hidden="true">V</span>
          <strong>{site.name}</strong>
        </a>

        <nav aria-label="Primary navigation">
          <ul>
            {site.navigation
              .filter(({ id }) => id !== 'contact')
              .map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={activeId === item.id ? 'location' : undefined}
                  >
                    {item.label}
                    {item.shortcut ? (
                      <kbd aria-hidden="true">{item.shortcut}</kbd>
                    ) : null}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <a className="portfolio-header__contact" href={`mailto:${site.email}`}>
          Let’s work together
        </a>
      </div>
    </header>
  );
}
