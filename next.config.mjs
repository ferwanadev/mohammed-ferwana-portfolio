/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Needed because the site has one root layout per language. See src/app/global-not-found.js.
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
    ];
  },
};

export default nextConfig;
