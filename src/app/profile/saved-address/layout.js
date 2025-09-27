export const metadata = {
  title: "Saved Addressess - DripLynk",
  description: "List of user saved addresses",
  keywords:
    "driplynk, ecommerce, retailers, Saved Addressess, top selling Saved Addressess",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Saved Addressess - DripLynk",
    description: "List of user saved addresses",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "List of user saved addresses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saved Addressess - DripLynk",
    description: "List of user saved addresses",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
