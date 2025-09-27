export const metadata = {
  title: "Password Reset Successful - DripLynk",
  description: "Password Reset successful ",
  keywords:
    "password, reset, forgot password, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Password Reset Successful - DripLynk",
    description: "Password Reset successful ",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Password Reset successful ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Password Reset Successful - DripLynk",
    description: "Password Reset successful ",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
