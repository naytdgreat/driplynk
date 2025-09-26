export const metadata = {
  title: "Brands - DripLynk",
  description: "Check out the retailers on DripLynk",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Brands - DripLynk",
    description: "Check out the retailers on DripLynk",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Check out the retailers on DripLynk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brands - DripLynk",
    description: "Check out the retailers on DripLynk",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
