export const metadata = {
  title: "Men clothing, Shoes and Accessories - DripLynk",
  description: "Find Men Clothing, Shoes, Accessories",
  keywords: "Men, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Men clothing, Shoes and Accessories - DripLynk",
    description: "Find Men Clothing, Shoes, Accessories",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Find Men Clothing, Shoes, Accessories",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Men clothing, Shoes and Accessories - DripLynk",
    description: "Find Men Clothing, Shoes, Accessories",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
