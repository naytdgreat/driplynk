export const metadata = {
  title: "Edit Profile - DripLynk",
  description: "View and update your profile",
  keywords:
    "profile, edit, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Edit Profile - DripLynk",
    description: "View and update your profile",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View and update your profile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edit Profile - DripLynk",
    description: "View and update your profile",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
