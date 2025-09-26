export const metadata = {
  title: "Join DripLynk - Create Your Account",
  description:
    "Sign up for DripLynk to shop from exclusive brands or start selling as a retailer. Create your free account in seconds.",
  keywords:
    "sign up, register, create account, driplynk, ecommerce, retailer signup, customer account, join driplynk",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Sign Up - Join DripLynk",
    description:
      "Create your DripLynk account to access thousands of brands or start your seller journey",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "DripLynk Sign Up",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sign Up - Join DripLynk",
    description: "Create your free DripLynk account today",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
