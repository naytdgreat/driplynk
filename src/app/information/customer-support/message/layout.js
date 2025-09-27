export const metadata = {
  title: "Send us a message - DripLynk",
  description: "Fill out the form, send us a message today.",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Send us a message - DripLynk",
    description: "Fill out the form, send us a message today.",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Fill out the form, send us a message today.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Send us a message - DripLynk",
    description: "Fill out the form, send us a message today.",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
