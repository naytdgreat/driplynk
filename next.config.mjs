/**
 * @type {import('next').NextConfig}
 */
import createNextIntlPlugin from "next-intl/plugin";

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

const withNextIntl = createNextIntlPlugin();

// ESM export
export default withNextIntl(nextConfig);
//export
