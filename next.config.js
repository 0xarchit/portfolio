/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Setting the app directory as the source directory
  // since we're using the App Router
  images: {
    domains: [],
  },
  async rewrites() {
    return [
      {
        source: '/.well-known/ard.json',
        destination: '/api/agent-discovery/catalog',
      },
      {
        source: '/.well-known/ai-catalog.json',
        destination: '/api/agent-discovery/catalog',
      },
    ];
  },
};

module.exports = nextConfig;
