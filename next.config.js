/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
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
    formats: ['image/avif','image/webp'],
    minimumCacheTTL: 86400,
  },
};
module.exports = nextConfig;
