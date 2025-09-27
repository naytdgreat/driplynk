export const metadata = {
  title: "Change password - DripLynk",
  description: "Change your password",
  keywords:
    "driplynk, ecommerce, retailers, Change password, top selling Change password",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Change password - DripLynk",
    description: "Change your password",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Change your password",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Change password - DripLynk",
    description: "Change your password",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
