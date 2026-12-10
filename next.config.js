/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/portfolio-media/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }];
  },
  images: {
    remotePatterns: [
      { protocol:'https', hostname:'*.edgeone.app' },
      { protocol:'https', hostname:'images.pexels.com' },
      { protocol:'https', hostname:'images.unsplash.com' },
      { protocol:'https', hostname:'blog.novatr.com' },
      { protocol:'https', hostname:'skylarkconstructions.com' },
      { protocol:'https', hostname:'www.cadtobim.com' },
      { protocol:'https', hostname:'www.elogictech.com' },
    ],
    formats: ['image/webp'],
    minimumCacheTTL: 604800,
  },
};
module.exports = nextConfig;
