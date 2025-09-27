export const metadata = {
  title: "Favorite Brands - DripLynk",
  description: "Check out a list of your favorite brands / retailers",
  keywords:
    "driplynk, ecommerce, retailers, Favorite Brands, top selling Favorite Brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Favorite Brands - DripLynk",
    description: "Check out a list of your favorite brands / retailers",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Check out a list of your favorite brands / retailers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Favorite Brands - DripLynk",
    description: "Check out a list of your favorite brands / retailers",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
