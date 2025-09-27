export const metadata = {
  title: "Reset Password - DripLynk",
  description: "Create a new password in order to access to your account.",
  keywords:
    "password, reset, forgot password, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Reset Password - DripLynk",
    description: "Create a new password in order to access to your account.",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Create a new password in order to access to your account.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reset Password - DripLynk",
    description: "Create a new password in order to access to your account.",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
