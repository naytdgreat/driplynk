export const metadata = {
  title: "Carts - DripLynk",
  description: "View and manage multi-carts",
  keywords:
    "Cart, Multi-cart, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Carts - DripLynk",
    description: "View and manage multi-carts",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View and manage multi-carts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Carts - DripLynk",
    description: "View and manage multi-carts",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
