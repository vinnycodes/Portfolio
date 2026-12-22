import { fileURLToPath } from 'node:url';

import type { NextConfig } from 'next';

// Lets every SCSS module write `@use 'scss' as *;`.
const sassLoadPaths = [fileURLToPath(new URL('./src/styles', import.meta.url))];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: { loadPaths: sassLoadPaths },
  // Images uploaded to Prismic, served by its image CDN.
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'images.prismic.io' }],
  },
  async redirects() {
    // Where the new site was previewed before it replaced the old homepage.
    return [
      { source: '/rebuild', destination: '/', permanent: true },
      { source: '/rebuild/:path*', destination: '/:path*', permanent: true },
    ];
  },
  async headers() {
    // Kept out of search results until the content is real (app/layout.tsx).
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive, noimageindex',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
