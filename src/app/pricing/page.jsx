// app/pricing/page.jsx

export const metadata = {
  title: "Pricing | Security Guard Management Platform | GuardsPro",
  description:
    "Explore flexible pricing plans designed for security companies of all sizes.",
  keywords: [
    "Security guard management system",
    "security guard mobile app",
    "guard tour system",
    "security guard management",
    "guard management software",
    "guard management system",
    "security patrol app",
  ],
  
  openGraph: {
    title: "Pricing | Security Guard Management Platform | GuardsPro",
    description:
      "Explore flexible pricing plans designed for security companies of all sizes.",
    url: "https://guardspro.com/pricing",
    siteName: "GuardsPro",
    type: "website",
    abstract: "Pricing information for the platform.",
  },
};

import PricingPage from "./pricing";

export default function Page() {
  return <PricingPage />;
}