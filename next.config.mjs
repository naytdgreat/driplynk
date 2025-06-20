export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Enable static exports
  // Optional: Add if you're using Image Optimization
  images: {
    unoptimized: true, // Disable since static exports can't use Next.js Image Optimization
  },
};

module.exports = nextConfig;
