export const metadata = {
  title: "Cart - DripLynk",
  description:
    "Manage single cart - Rename cart, remove items from cart, increment and decrement item quantity, empty cart",
  keywords:
    "Manage cart, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Cart - DripLynk",
    description:
      "Manage single cart - Rename cart, remove items from cart, increment and decrement item quantity, empty cart",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Manage single cart - Rename cart, remove items from cart, increment and decrement item quantity, empty cart",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cart - DripLynk",
    description:
      "Manage single cart - Rename cart, remove items from cart, increment and decrement item quantity, empty cart",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
