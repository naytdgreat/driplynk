export const metadata = {
  title: "Email Verification - DripLynk",
  description: "Enter the OTP Code sent to your email",
  keywords:
    "Email verification, password, reset, forgot password, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Email Verification - DripLynk",
    description: "Enter the OTP Code sent to your email",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Enter the Email Code sent to your email",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Email Verification - DripLynk",
    description: "Enter the OTP Code sent to your email",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
