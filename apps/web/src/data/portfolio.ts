import * as prismic from '@prismicio/client';
import type { Content } from '@prismicio/client';
import { cache } from 'react';

import { createClient } from '@/lib/prismic';
import type { FaqEntry, FlightStoryContent } from '@/types/content';

import { getSuggestedAnswers } from './ask';

import { type FlightStoryParts, toFlightStory } from './flightstory';
import type { Linked } from './prismic';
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

/** Stands in for the FlightStory page until it is published. */
const EMPTY_PAGE = {
  data: { slices: [] },
} as unknown as Content.FlightstoryDocument;

/** Every type the page's slices link to, so relationships resolve locally. */
const LINKED_TYPES = [
  'project',
  'fs_project',
  'side_project',
  'read',
  'note',
  'current_reads',
  'current_notes',
  'current_inspiration',
] as const;

/** Published documents the page's slices can link to, by id. */
const getLinked = cache(async (): Promise<Linked> => {
  const docs = await createClient().dangerouslyGetAll({
    filters: [prismic.filter.any('document.type', [...LINKED_TYPES])],
  });
  return new Map(docs.map((doc) => [doc.id, doc]));
});

/**
 * Whether each nav link's section is on the page. A section whose slice
 * was removed in Prismic renders nothing, so its link and shortcut go too.
 */
function onPage({ flightStory }: FlightStoryParts) {
  const present: Record<string, boolean> = {
    brief: Boolean(flightStory.brief.title),
    role: Boolean(flightStory.role.title),
    play: Boolean(flightStory.lab.title),
  };
  return ({ id }: { id: string }) => present[id] ?? true;
}

/**
 * The page's sections with the settings and the chat's fixed lines kept in
 * code, and its suggested questions from Prismic. The nav lists only the
 * sections that are on the page.
 */
function assemble(
  parts: FlightStoryParts,
  entries: readonly FaqEntry[],
  contactLabel?: string
): FlightStoryContent {
  const { home, flightStory } = parts;
  const { faq, ...sections } = home;
  return {
    ...sections,
    flightStory,
    site: {
      ...SITE,
      contactLabel: contactLabel || SITE.contactLabel,
      navigation: SITE.navigation.filter(onPage(parts)),
    },
    faq: { ...faq, ...FAQ_CHAT, entries },
  };
}

/**
 * All the site's content. On this branch the FlightStory document replaces
 * Home: its slices give each section, following their links to projects,
 * their highlights and side projects; Globals gives the contact button's
 * text. The chat's suggested questions are the `ask_answer` documents
 * marked as suggested (data/ask.ts); settings and the chat's fixed lines
 * are in code (data/site.ts). A section with no slice in Prismic is empty.
 *
 * @see {@link ./flightstory.ts} and {@link ./prismic.ts} for how documents
 * become these shapes.
 */
export const getPortfolioContent = cache(
  async (): Promise<FlightStoryContent> => {
    const client = createClient();
    const [globals, page, linked, suggested] = await Promise.all([
      single(client.getSingle('globals')),
      single(client.getSingle('flightstory')),
      getLinked(),
      getSuggestedAnswers(),
    ]);
    return assemble(
      toFlightStory(page ?? EMPTY_PAGE, linked),
      suggested,
      globals?.data.contact_label ?? undefined
    );
  }
);

/**
 * Content for slices being edited in Prismic's Page Builder, which sends
 * them to app/slice-simulator before they are saved.
 */
export async function getSimulatedContent(
  slices: Content.FlightstoryDocument['data']['slices']
): Promise<FlightStoryContent> {
  const page = { data: { slices } } as Content.FlightstoryDocument;
  const [linked, suggested] = await Promise.all([
    getLinked(),
    getSuggestedAnswers(),
  ]);
  return assemble(toFlightStory(page, linked), suggested);
}
