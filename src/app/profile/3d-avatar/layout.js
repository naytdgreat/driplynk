export const metadata = {
  title: "3D Avatar Data",
  description:
    "Complete your 3D-Avatar Data In order to get a personalised Try-on experience",
  keywords:
    "3D, Try-on, driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "3D Avatar Data",
    description:
      "Complete your 3D-Avatar Data In order to get a personalised Try-on experience",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Complete your 3D-Avatar Data In order to get a personalised Try-on experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "3D Avatar Data",
    description:
      "Complete your 3D-Avatar Data In order to get a personalised Try-on experience",
  },
};

export default function SignupLayout({ children }) {
  return children;
}
