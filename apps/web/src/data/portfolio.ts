import * as prismic from '@prismicio/client';
import type { Content } from '@prismicio/client';
import { cache } from 'react';

import { createClient } from '@/lib/prismic';
import type { PortfolioContent } from '@/types/content';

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

/** Stands in for Home until it is published. */
const EMPTY_HOME = {
  data: { slices: [] },
} as unknown as Content.HomepageDocument;

/** Every type the Home slices link to, so relationships resolve locally. */
const LINKED_TYPES = [
  'project',
  'side_project',
  'read',
  'note',
  'current_reads',
  'current_notes',
  'current_inspiration',
] as const;

/** Published documents the Home slices can link to, by id. */
const getLinked = cache(async (): Promise<Linked> => {
  const docs = await createClient().dangerouslyGetAll({
    filters: [prismic.filter.any('document.type', [...LINKED_TYPES])],
  });
  return new Map(docs.map((doc) => [doc.id, doc]));
});

/** Home's sections with the settings and FAQ chat kept in code. */
function assemble(home: HomeContent, contactLabel?: string): PortfolioContent {
  const { faq, ...sections } = home;
  return {
    ...sections,
    site: { ...SITE, contactLabel: contactLabel || SITE.contactLabel },
    faq: { ...faq, ...FAQ_CHAT },
  };
}

/**
 * All the site's content. The Home document's slices give each section,
 * following their links to projects, side projects, reads and
 * inspiration; Globals gives the contact button's text. Settings and the
 * FAQ chat's fixed lines and answers are in code (data/site.ts) until the
 * AI FAQ replaces them. A section with no slice in Prismic is empty.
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
      toHome(home ?? EMPTY_HOME, linked),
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
  return assemble(toHome(home, await getLinked()));
}
