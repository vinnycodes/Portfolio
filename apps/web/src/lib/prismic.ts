import * as prismic from '@prismicio/client';

export const repositoryName = process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT ?? '';

export function createClient(config: prismic.ClientConfig = {}) {
  if (!repositoryName) {
    throw new Error('NEXT_PUBLIC_PRISMIC_ENVIRONMENT is not configured.');
  }

  return prismic.createClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN,
    ...config,
  });
}
