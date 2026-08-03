export const metadata = {
  title: "Product Information | Security Guard Management Platform | GuardsPro",
  description: "Learn about the features and capabilities of our security management platform.",
  keywords: [
    
  ],
  abstract: "Detailed information about the product.",
};
import React from 'react'
import Hero from './Hero'
import BackOfficeDashboard from './BackOfficeDashboard'
import FeatureTabs from './FeatureTabs'
import GuardWebPortal from './GuardWebPortal'
import MobileApps from './MobileApps'
import ClientWebPortal from './ClientWebPortal'
import OperationsTabs from './OperationsTabs'
import FreeTrial from '../components/HomeComponents/FreeTrial'

const ProductInfo = () => {
    const dashboardFeatures = [
        {
            title: 'Monitor and Control Operations in Real Time',
            description: 'Oversee all on-site, mobile, and back-office operations through a single interface.'
        },
        {
            title: 'Build Transparent Client Relationships',
            description: 'Share reports, schedules, and updates to enhance trust and accountability.'
        },
        {
            title: 'Enhance Guard Efficiency Across All Sites',
            description: 'Maximize productivity with advanced analytics, automation, and performance tracking.'
        },
    ];
    return (
        <>
            <Hero />
            <BackOfficeDashboard data={dashboardFeatures} />
            <FeatureTabs />
            <MobileApps />
            <GuardWebPortal />
            <ClientWebPortal />
            <OperationsTabs />
            <FreeTrial />
        </>
    )
}

export default ProductInfo