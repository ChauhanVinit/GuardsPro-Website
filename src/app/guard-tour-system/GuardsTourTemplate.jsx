import React from 'react'
import Hero from './GuardsTourComponents/Hero'
import VideoProjector from '@/app/components/VideoProjector'
import OptimizeGuardManagement from './GuardsTourComponents/OptimizeGuardManagement'
import FeaturesHighlights from './GuardsTourComponents/FeaturesHighlights'
import ActionableIntelligence from './GuardsTourComponents/ActionableIntelligence'
import CustomerTestimonial from './GuardsTourComponents/CustomerTestimonial'
import MatricDashboard from './GuardsTourComponents/MatricDashboard'
import AssetSections from './GuardsTourComponents/AssetSection'
import AssetSimplicity from './GuardsTourComponents/AssetSimplicity'
import PostsiteControl from './GuardsTourComponents/PostsiteControl'
import HumancapitalSection from './GuardsTourComponents/HumancapitalSection'
import EnterpriseHub from './GuardsTourComponents/EnterpriseHub'
import InteractiveProductTour from './GuardsTourComponents/InteractiveProductTour'
import FreeTrial from '@/app/components/HomeComponents/FreeTrial'
import ImageContainer from './GuardsTourComponents/ImageContainer'
import TimeclockSection from './GuardsTourComponents/TimeclockSection'
import EstimateSection from './GuardsTourComponents/EstimateSection'
import SchedulingProcess from './GuardsTourComponents/SchedulingProcess'
import SimplifyInvoicing from './GuardsTourComponents/SimplifyInvoicing'
import SiteControl from './GuardsTourComponents/SiteControl'

import ClientsTestimonials from '../components/HomeComponents/ClientsTestimonials'

export default function GuardsTourTemplate({ data }) {
    return (
        <>
            <Hero {...(data?.hero || {})} />
            
            {!data?.hideVideo && (
                !data?.assetSimplicity && (
                    data?.video?.image ? (
                        <ImageContainer image={data?.video?.image} />
                    ) : (
                        <VideoProjector videoSrc={data?.video?.src || "/videos/overview.mp4"} videoType={data?.video?.type || "video/mp4"}/>
                    )
                )
            )}

            <FeaturesHighlights {...(data?.featuresHighlights || {})} />
            {data?.timeClockFeatures &&
                Object.keys(data.timeClockFeatures).length > 0 && (
                    <TimeclockSection timeClockFeatures={data.timeClockFeatures} />
            )}
            <EstimateSection estimateSection={data.estimateSection} />
            {data?.schedulingProcessing &&
                Object.keys(data.schedulingProcessing).length > 0 && (
                    <SchedulingProcess schedulingProcessing={data.schedulingProcessing} />
            )}
            {data?.simplifyInvoicing && (
                <SimplifyInvoicing simplifyInvoicing={data.simplifyInvoicing} />
            )}

            {data?.granularPostSiteControl && (
                <>
                    <PostsiteControl granularPostSiteControl={data.granularPostSiteControl} />
                    <EnterpriseHub data={data} />
                    <HumancapitalSection humanCapital={data.humanCapital} />
                    <InteractiveProductTour data={data}/>
                    <SiteControl siteControl={data?.siteControl} />
                </>
            )}

            {/* {data?.matricDashboard && Object.keys(data.matricDashboard).length > 0 && (
                <MatricDashboard {...data.matricDashboard} />
            )} */}

            {data?.AssetSection?.mediaContentData?.length > 0 && (
                <AssetSections
                    mediaContentData={data.AssetSection.mediaContentData}
                />
            )}

            {/* {data?.assetSimplicity && Object.keys(data.assetSimplicity).length > 0 && (
                <AssetSimplicity assetSimplicity={data.assetSimplicity} />
            )} */}

            {!data?.assetSimplicity && (
                <>
                    {data?.optimizeGuardManagement &&
                        Object.keys(data.optimizeGuardManagement).length > 0 && (
                            <OptimizeGuardManagement {...data.optimizeGuardManagement} />
                    )}
                </>
            )}

            {data?.actionableIntelligence &&
                Object.keys(data.actionableIntelligence).length > 0 && (
                    <ActionableIntelligence {...data.actionableIntelligence} />
            )}

            {/* <CustomerTestimonial {...(data?.customerTestimonial || {})} /> */}

            <ClientsTestimonials {...(data?.ClientsTestimonials || {})} />
            {/* {!data?.assetSimplicity && (
                <FreeTrial />
            )} */}
        </>
    )
}