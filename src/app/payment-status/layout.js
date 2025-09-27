export const metadata = {
  title: "Payment Status - DripLynk",
  description: "Returns payment status",
  keywords:
    "payment, success, failed, cancelled, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Payment Status - DripLynk",
    description: "Returns payment status",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Returns payment status",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payment Status - DripLynk",
    description: "Returns payment status",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
