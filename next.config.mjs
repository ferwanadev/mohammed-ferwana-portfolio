/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Needed because each language has its own root layout. See src/app/global-not-found.js.
    globalNotFound: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
  },
  async redirects() {
    return [
      {
        source: '/lab',
        destination: '/#learning-radar',
        permanent: false,
      },
      // The old Arabic services page gave way to the Arabic home.
      {
        source: '/services',
        destination: '/ar',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
