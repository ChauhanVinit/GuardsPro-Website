export const metadata = {
  title: "Customer Success | Security Guard Management Platform | GuardsPro",
  description: "Discover how customers achieve operational success using our security platform.",
  keywords: [
    
  ],
  abstract: "Stories showcasing customer achievements.",
};
import React from "react";
import FreeTrial from "../components/HomeComponents/FreeTrial";
import Testimonies from "./Testimonies";
import HeroSection from "./HeroSection";
import PhysicalSecurityTeam from "./PhysicalSecurityTeam";
import CompanyReview from "./CompanyReview";
import GuardsPro from "./GuardsPro";
import ClientReviews from "./ClientReviews";

const CustomerSuccess = () => {
    return (
        <>
            <HeroSection />
            <PhysicalSecurityTeam />
            <CompanyReview />
            <ClientReviews />
            <GuardsPro />
            <Testimonies />
            <FreeTrial />
        </>
    )
}

export default CustomerSuccess