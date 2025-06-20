/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
    output: "export", // Enable static exports
  },
};

export default nextConfig;
