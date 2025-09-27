export const metadata = {
  title: "Products to rate and review - DripLynk",
  description: "View product ratings and reviews",
  keywords:
    "driplynk, ecommerce, retailers, Products to rate and review, top selling Products to rate and review",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Products to rate and review - DripLynk",
    description: "View product ratings and reviews",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View product ratings and reviews",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products to rate and review - DripLynk",
    description: "View product ratings and reviews",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
