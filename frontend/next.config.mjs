/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@portfolio/types'],
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
