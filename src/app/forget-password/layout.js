export const metadata = {
  title: "Forget Password - DripLynk",
  description:
    "Enter the email address with your account and we'll send an email confirmation to reset your password",
  keywords:
    "password, reset, forgot password, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Forget Password - DripLynk",
    description:
      "Enter the email address with your account and we'll send an email confirmation to reset your password",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Enter the email address with your account and we'll send an email confirmation to reset your password",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Forget Password - DripLynk",
    description:
      "Enter the email address with your account and we'll send an email confirmation to reset your password",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
