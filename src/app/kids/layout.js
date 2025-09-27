export const metadata = {
  title: "Kids clothing, Shoes and Accessories - DripLynk",
  description: "Find Kids Clothing, Shoes, Accessories",
  keywords: "kids, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Kids clothing, Shoes and Accessories - DripLynk",
    description: "Find Kids Clothing, Shoes, Accessories",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Find Kids Clothing, Shoes, Accessories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kids clothing, Shoes and Accessories - DripLynk",
    description: "Find Kids Clothing, Shoes, Accessories",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
