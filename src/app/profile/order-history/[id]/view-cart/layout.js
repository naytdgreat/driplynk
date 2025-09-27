export const metadata = {
  title: "Order Items - DripLynk",
  description: "View your Order Items",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Order Items - DripLynk",
    description: "View your Order Items",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View your Order Items",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Order Items - DripLynk",
    description: "View your Order Items",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
