export const metadata = {
  title: "Order History - DripLynk",
  description: "View your order history",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Order History - DripLynk",
    description: "View your order history",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View your order history",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Order History - DripLynk",
    description: "View your order history",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
