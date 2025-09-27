export const metadata = {
  title: "Product Detail - DripLynk",
  description: "View product details",
  keywords:
    "product details, description, price, Try-on, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Product Detail - DripLynk",
    description: "View product details",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View product details",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Detail - DripLynk",
    description: "View product details",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
