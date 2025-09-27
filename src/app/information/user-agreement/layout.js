export const metadata = {
  title: "User Agreement (Terms of use) - DripLynk",
  description:
    "Welcome to DripLynk! By using our services, you agree to be bound by our terms and conditions",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "User Agreement (Terms of use) - DripLynk",
    description:
      "Welcome to DripLynk! By using our services, you agree to be bound by our terms and conditions",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Welcome to DripLynk! By using our services, you agree to be bound by our terms and conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "User Agreement (Terms of use) - DripLynk",
    description:
      "Welcome to DripLynk! By using our services, you agree to be bound by our terms and conditions",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
