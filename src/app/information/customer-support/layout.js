export const metadata = {
  title: "Customer Support - DripLynk",
  description: "Need help? We’ve got you.",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Customer Support - DripLynk",
    description: "Need help? We’ve got you.",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Need help? We’ve got you.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Support - DripLynk",
    description: "Need help? We’ve got you.",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
