/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedForwardedHosts: ['agentic-822cedea.vercel.app']
    }
  }
};

export default nextConfig;
