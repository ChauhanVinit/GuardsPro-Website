"use client"
import React from 'react'
import Hero from './Hero'
import CompatibilitySection from './CompatibilitySection'
import VideoProjector from '@/app/components/VideoProjector'
import FeatureContent from './FeatureContent'
import MediaFeatureList from './MediaFeatureList'
import ClientsTestimonials from '../components/HomeComponents/ClientsTestimonials'
import ValueProp from './ValueProp'
import CoreFeatures from './CoreFeatures'

const MobileAppsTemplate = ({ data }) => {
  const { hero, compatibility, overviewVideo, featureContent, mediaFeatures, valueProp, coreFeatures } = data || {}
  return (
    <>
      <Hero {...(hero || {})} />
      <CompatibilitySection {...(compatibility || {})} />
      {/* {overviewVideo?.src && (
        <VideoProjector
          videoClassName={overviewVideo?.className || "w-full mx-auto shadow-2xl shadow-primary/30 bg-white border-2 border-[#66B7FF] !rounded-[20px]"}
          videoSrc={overviewVideo.src}
        />
      )} */}
      <FeatureContent {...(featureContent || {})} />
      <CoreFeatures {...(coreFeatures || {})} />          
      <MediaFeatureList {...(mediaFeatures || {})} />
      <ClientsTestimonials />
      <ValueProp {...(valueProp || {})} />
    </>
  )
}

export default MobileAppsTemplate



{/* <FloatingImagesSection title={floatingImages?.title} topRow={floatingImages?.topRow} bottomRow={floatingImages?.bottomRow} /> */}