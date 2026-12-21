import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  // Only honoured over HTTPS, so local http:// development is unaffected.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
];

const nextConfig: NextConfig = {
  // Same defaults as create-next-app for this Next.js version.
  cacheComponents: true,
  partialPrefetching: true,
  // Windows local builds block child-process loopback sockets in this environment;
  // keep Linux/CI builds on the default runtime strategy.
  ...(process.platform === 'win32'
    ? { experimental: { turbopackPluginRuntimeStrategy: 'workerThreads' as const } }
    : {}),

  poweredByHeader: false,

  env: {
    // Lets the footer stamp the build year into the static HTML. The client
    // corrects it if the site is still running after New Year (see Footer.tsx).
    NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()),
  },

  images: {
    // Only our own photography may pass through the image optimizer.
    localPatterns: [{ pathname: '/images/**', search: '' }],
  },

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        // Photos keep stable filenames, so cache them for a year. If a photo is
        // ever replaced, rename it so returning visitors pick up the new file.
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
