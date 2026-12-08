import { fileURLToPath } from 'node:url';

import type { NextConfig } from 'next';

// Lets every SCSS module write `@use 'scss' as *;`.
const sassLoadPaths = [fileURLToPath(new URL('./src/styles', import.meta.url))];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  sassOptions: { loadPaths: sassLoadPaths },
  async headers() {
    return [
      {
        source: '/rebuild/:path*',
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
