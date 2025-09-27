export const metadata = {
  title: "DripLynk Information",
  description:
    "More information about DripLynk, Privacy Policy, User Agreement, Customer Support",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "DripLynk Information",
    description:
      "More information about DripLynk, Privacy Policy, User Agreement, Customer Support",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "More information about DripLynk, Privacy Policy, User Agreement, Customer Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DripLynk Information",
    description:
      "More information about DripLynk, Privacy Policy, User Agreement, Customer Support",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
