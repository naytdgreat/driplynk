import { Inter } from "next/font/google";
import "./globals.css";
import ReduxProvider from "../../components/reduxProvider";
import ThemeWrapper from "../../components/ui/themeWrapper";
import { Suspense } from "react"; // Add this import
import dynamic from "next/dynamic"; // Add this import
import { NextIntlClientProvider } from "next-intl";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Use dynamic import with suspense for Preloader
const Preloader = dynamic(() => import("../../components/ui/preloader"), {
  suspense: true,
});

export const metadata = {
  title: "Welcome to DripLynk",
  description:
    "Shop your favorite Clothing, Shoes and Accessories. Try-on any of our products and see how it fits on you",
  keywords: "driplynk, ecommerce, retailers, brands, top selling brands",
  robots: "noindex, nofollow", // Optional: prevent signup pages from being indexed
  openGraph: {
    title: "Welcome to DripLynk",
    description:
      "Shop your favorite Clothing, Shoes and Accessories. Try-on any of our products and see how it fits on you",
    type: "website",
    images: [
      {
        url: "/images/icons/driplynk-logo.svg", // Add your signup page OG image
        width: 1200,
        height: 630,
        alt: "Shop your favorite Clothing, Shoes and Accessories. Try-on any of our products and see how it fits on you",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Welcome to DripLynk",
    description: "Check out the retailers on DripLynk",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <NextIntlClientProvider>
          <Suspense fallback={null}>
            <Preloader />
          </Suspense>
          <ReduxProvider>
            <ThemeWrapper>{children}</ThemeWrapper>
          </ReduxProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
