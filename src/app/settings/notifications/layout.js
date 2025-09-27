export const metadata = {
  title: "Notifications - DripLynk",
  description: "View all notifications",
  keywords:
    "driplynk, ecommerce, retailers, Notifications, top selling Notifications",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Notifications - DripLynk",
    description: "View all notifications",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "View all notifications",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notifications - DripLynk",
    description: "View all notifications",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
