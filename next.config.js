/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreDevErrors: true, // Ignores TypeScript errors during development
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "192.168.5.31",
        port: "3000",
        pathname: "/public/storage/documents/**",
      },
    ],
  },
};

module.exports = nextConfig;
