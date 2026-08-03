import SuccessStories from "./SuccessStories";
export const metadata = {
  title: "Case Study | Security Guard Management Platform | GuardsPro",
  description: "See how security companies improve operations and efficiency using our platform.",
  keywords: [
    
  ],
  abstract: "Real-world success stories using the platform.",
  openGraph: {
    title: "GuardsPro Case Studies",
    description:
      "See how security companies improve efficiency and accountability using GuardsPro.",
    url: "https://guardspro.com/case-study",
    siteName: "GuardsPro",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <SuccessStories />;
}