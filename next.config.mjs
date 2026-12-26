/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cijfaqnzywjrbzqvgrnd.supabase.co',
      },
    ],
    unoptimized: false,
  },
};

export default nextConfig;
