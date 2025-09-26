// app/login/layout.js
export const metadata = {
  title: "Login to Your Account - DripLynk",
  description:
    "Sign in to your DripLynk account to access exclusive brands and seller dashboard. Secure login for customers and retailers.",
  keywords:
    "login, sign in, driplynk, ecommerce, retailer login, customer login",
  robots: "noindex, nofollow", // Optional: prevent login pages from being indexed
  openGraph: {
    title: "Login - DripLynk",
    description: "Secure login for DripLynk customers and retailers",
    type: "website",
  },
};

export default function LoginLayout({ children }) {
  return children;
}
