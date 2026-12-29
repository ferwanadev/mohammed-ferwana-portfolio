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
    // Pages of the previous site.
    return Object.entries({
      '/about': '/',
      '/experience': '/',
      '/contact': '/',
      '/projects': '/',
      '/lab': '/',
      '/services': '/ar',
      '/projects/insurflow': '/projects/sawn',
    }).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
