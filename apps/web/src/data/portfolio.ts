import * as prismic from '@prismicio/client';
import type { Content } from '@prismicio/client';
import { cache } from 'react';

import { createClient } from '@/lib/prismic';
import type { PortfolioContent } from '@/types/content';

import { mockPortfolioContent as mock } from './mock/portfolio';
import { type HomeContent, type Linked, toHome } from './prismic';
import { FAQ_CHAT, SITE } from './site';

/** A singleton, or undefined until it is created and published. */
async function single<T>(request: Promise<T>): Promise<T | undefined> {
  try {
    return await request;
  } catch (error) {
    if (error instanceof prismic.NotFoundError) return undefined;
    throw error;
  }
}

/** Every type the Home slices link to, so relationships resolve locally. */
const LINKED_TYPES = [
  'project',
  'side_project',
  'read',
  'current_reads',
  'current_inspiration',
] as const;

/** Published documents the Home slices can link to, by id. */
const getLinked = cache(async (): Promise<Linked> => {
  const docs = await createClient().dangerouslyGetAll({
    filters: [prismic.filter.any('document.type', [...LINKED_TYPES])],
  });
  return new Map(docs.map((doc) => [doc.id, doc]));
});

/** Sections from Prismic over the mock, with the settings kept in code. */
function assemble(home: HomeContent, contactLabel?: string): PortfolioContent {
  const { faq, ...sections } = home;
  return {
    ...mock,
    ...sections,
    site: { ...SITE, contactLabel: contactLabel || SITE.contactLabel },
    faq: { ...mock.faq, ...FAQ_CHAT, ...faq },
  };
}

/**
 * All the site's content. The Home document's slices give each section,
 * following their links to projects, side projects, reads and
 * inspiration; Globals gives the contact button's text. Settings and the
 * FAQ chat's fixed lines are in code (data/site.ts). Until a section is
 * filled in Prismic it shows the mock, and FAQ answers stay in the mock
 * until the AI FAQ replaces them.
 *
 * @see {@link ./prismic.ts} for how documents become these shapes.
 */
export const getPortfolioContent = cache(
  async (): Promise<PortfolioContent> => {
    const client = createClient();
    const [globals, home, linked] = await Promise.all([
      single(client.getSingle('globals')),
      single(client.getSingle('homepage')),
      getLinked(),
    ]);
    return assemble(
      home ? toHome(home, linked, mock.profile) : {},
      globals?.data.contact_label ?? undefined
    );
  }
);

/**
 * Content for slices being edited in Prismic's Page Builder, which sends
 * them to app/slice-simulator before they are saved.
 */
export async function getSimulatedContent(
  slices: Content.HomepageDocument['data']['slices']
): Promise<PortfolioContent> {
  const home = { data: { slices } } as Content.HomepageDocument;
  return assemble(toHome(home, await getLinked(), mock.profile));
}
