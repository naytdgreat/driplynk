export const metadata = {
  title: "OTP Verification - DripLynk",
  description: "Enter the OTP Code sent to your email",
  keywords:
    "OTP verification, password, reset, forgot password, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "OTP Verification - DripLynk",
    description: "Enter the OTP Code sent to your email",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Enter the OTP Code sent to your email",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OTP Verification - DripLynk",
    description: "Enter the OTP Code sent to your email",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
