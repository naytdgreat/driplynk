export const metadata = {
  title: "Privacy Policy - DripLynk",
  description: "Your data, your rules. We protect it",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Privacy Policy - DripLynk",
    description: "Your data, your rules. We protect it",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Your data, your rules. We protect it",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - DripLynk",
    description: "Your data, your rules. We protect it",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
