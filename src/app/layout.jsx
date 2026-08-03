import { Figtree, Sofia_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import HeaderClient from "./components/HeaderClient";
import Footer from "./components/Footer";
import Script from "next/script";
import PrivacyConsent from "@/app/PravacyConsent"
import ToasterProvider from "./components/ToasterProvider"

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const sofiaSans = Sofia_Sans({
  variable: "--font-sofia-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Security Guard Management Platform | GuardsPro",
  description:
    "GuardsPro is a security guard management platform designed to streamline your private security patrol business, making it easy to manage security guards.",
  keywords: [
    "Physical security management platform",
    "GuardsPro",
    "Guard Management",
    "Workforce Management",
    "Online Reporting",
    "Real-Time Tracking",
    "GPS Tracking",
    "Visitor Management",
    "Guard Web Portal",
    "Client Web Portal",
    "Guards Mobile App",
    "Client Mobile App",
  ],
  abstract:
    "GuardsPro security guard management platform is all in one solution, which enhances your ability to serve your clients effectively.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>

        <PrivacyConsent />

        {/* Privacy Consent by TermsFeed (https://www.termsfeed.com) */}
        <script type="text/javascript" src="https://cdn.termsfeedtag.com/plugins/pc/v1/0e6aa955720848c2a2b0bc0ba707ff4c/plugin.js" async></script>
        {/* End Privacy Consent by TermsFeed (https://www.termsfeed.com) */}

        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N49DD9D');
          `}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body className={`${figtree.variable} ${plusJakartaSans.variable} ${sofiaSans.variable} antialiased`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N49DD9D" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <HeaderClient />
        {children}

        <Footer />
        <ToasterProvider />
      </body>
    </html>
  );
}