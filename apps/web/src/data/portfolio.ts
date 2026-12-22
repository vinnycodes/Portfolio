import * as prismic from '@prismicio/client';
import { cache } from 'react';

import { createClient } from '@/lib/prismic';
import type { PortfolioContent } from '@/types/content';

import { mockPortfolioContent as mock } from './mock/portfolio';
import {
  toBook,
  toHome,
  toInspiration,
  toProject,
  toSideProject,
  toSite,
  toTimelineEntry,
} from './prismic';

/** A list from Prismic, or the mock's until that type has documents. */
const orMock = <T>(items: T[], fallback: readonly T[]) =>
  items.length > 0 ? items : fallback;

/** A singleton, or undefined until it is created and published. */
async function single<T>(request: Promise<T>): Promise<T | undefined> {
  try {
    return await request;
  } catch (error) {
    if (error instanceof prismic.NotFoundError) return undefined;
    throw error;
  }
}

/**
 * All the site's content, from Prismic. Until a type has published
 * documents its part comes from the mock, so content can be filled in a
 * piece at a time. FAQ answers stay in the mock until the AI FAQ replaces
 * them.
 *
 * @see {@link ./prismic.ts} for how documents become these shapes.
 */
export const getPortfolioContent = cache(
  async (): Promise<PortfolioContent> => {
    const client = createClient();
    const [
      globals,
      home,
      projects,
      sideProjects,
      books,
      timeline,
      inspiration,
    ] = await Promise.all([
      single(client.getSingle('globals')),
      single(client.getSingle('homepage')),
      client.getAllByType('project'),
      client.getAllByType('side_project'),
      client.getAllByType('book'),
      client.getAllByType('timeline_entry'),
      client.getAllByType('inspiration_group'),
    ]);
    const homeContent = home && toHome(home, mock.profile);
    const kind = (k: string) => timeline.filter((doc) => doc.data.kind === k);

    return {
      ...mock,
      ...homeContent,
      site: globals ? toSite(globals, mock.site) : mock.site,
      faq: { ...mock.faq, ...homeContent?.faq },
      projects: orMock(projects.map(toProject), mock.projects),
      sideProjects: orMock(sideProjects.map(toSideProject), mock.sideProjects),
      reading: orMock(books.map(toBook), mock.reading),
      experience: orMock(
        kind('Experience').map(toTimelineEntry),
        mock.experience
      ),
      awards: orMock(kind('Award').map(toTimelineEntry), mock.awards),
      inspiration: orMock(inspiration.map(toInspiration), mock.inspiration),
    };
  }
);
