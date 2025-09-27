export const metadata = {
  title: "Wishlist - DripLynk",
  description: "View and manage your wishlist",
  keywords:
    "wishlist, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Wishlist - DripLynk",
    description: "View and manage your wishlist",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View and manage your wishlist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wishlist - DripLynk",
    description: "View and manage your wishlist",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
