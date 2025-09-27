export const metadata = {
  title: "Languages - DripLynk",
  description: "Switch from one language to another.",
  keywords:
    "language, driplynk, ecommerce, retailers, Languages, top selling Languages",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Languages - DripLynk",
    description: "Switch from one language to another.",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Switch from one language to another.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Languages - DripLynk",
    description: "Switch from one language to another.",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
