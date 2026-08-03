export const metadata = {
  title: "Benefits | Security Guard Management Platform | GuardsPro",
  description: "Discover how our platform improves efficiency, accountability, and security operations.",
  keywords: [
        "Security guard management system",
        "security guard mobile app",
        "guard tour system",
        "security guard management",
        "guard management software",
        "guard management system",
        "security patrol app",
  ],
  abstract: "Key benefits of using the platform.",
};

import React from 'react'
import Image from 'next/image'
import FreeTrial from '../components/HomeComponents/FreeTrial'
import BenefitsHero from './sections/BenefitsHero'
import OperationalEfficiency from './sections/OperationalEfficiency'
import DashboardHighlight from './sections/DashboardHighlight'
import VisibilityFeatures from './sections/VisibilityFeatures'
import MoreHighlights from './sections/MoreHighlights'

const Benefits = () => {
    return (
        <>
            <BenefitsHero />
            <OperationalEfficiency />
            <DashboardHighlight />
            <VisibilityFeatures />
            <MoreHighlights />
            <FreeTrial />
        </>

    )
}

export default Benefits