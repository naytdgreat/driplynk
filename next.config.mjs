/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  trailingSlash: true,
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://driplynkapi.coderigi.co/v1/:path*",
      },
    ];
  },
};

// ESM export
export default nextConfig;
