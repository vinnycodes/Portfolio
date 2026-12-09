import { useEffect, useState } from 'react';

import type { NavigationItem } from '@/types/content';

/** Id of the section crossing the middle of the viewport, if any. */
export function useActiveSection(items: readonly NavigationItem[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    items.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [items]);

  return activeId;
}
