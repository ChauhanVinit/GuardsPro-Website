import React from 'react'
import Hero from './SolutionComponents/Hero'
import TrustedBySection from '../components/HomeComponents/TrustedBySection'
import CorporateApproach from './SolutionComponents/CorporateApproach'
import CoreFeatures from './SolutionComponents/CoreFeatures'
import TestimonialAndGrowth from './SolutionComponents/TestimonialAndGrowth'
import PricingPlan from './SolutionComponents/PricingPlan'
import FreeTrial from '@/app/components/HomeComponents/FreeTrial'

export default function SolutionTemplate({ data }) {
    return (
        <>
            <Hero {...(data?.hero || {})} />
            <TrustedBySection />
            {/* <TrustedBySection {...(data?.trustedBy || {})} /> */}
            <CorporateApproach {...(data?.approach || {})} />
            <CoreFeatures {...(data?.coreFeatures || {})} />
            <TestimonialAndGrowth {...(data?.testimonialAndGrowth || {})} />
            {data?.showPricing !== false && (   // 👈 Condition added
                <PricingPlan {...(data?.pricing || {})} />
            )}

            <FreeTrial />
        </>
    )
}


