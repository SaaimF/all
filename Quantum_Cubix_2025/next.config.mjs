/** @type {import('next').NextConfig} */
const url = new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000');

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
      },
      {
        protocol: url.protocol.replace(':', ''), // ensures "http" or "https"
        hostname: url.hostname,
        port: url.port || undefined, // Next.js prefers undefined if no port
      },
    ],
  },
};

export default nextConfig;
