"use client"
import React from 'react'
import VideoProjector from '@/app/components/VideoProjector'
import FeatureHighlights from './FeatureHighlights'
import GuardsDeskAutomation from './GuardsDeskAutomation'
import MediaContentSections from './MediaContentSections'
import ClientsTestimonials from '../components/HomeComponents/ClientsTestimonials'
import FreeTrial from '../components/HomeComponents/FreeTrial'
import Hero from './Hero'
import ImageContainer from '../guard-tour-system/GuardsTourComponents/ImageContainer'

const WebPortalTemplate = ({ data }) => {
  const { hero, overviewVideo, featureHighlights, guardsDeskAutomation, mediaContent, hideVideo } = data || {}
  return (
    <>                                             
      <Hero {...(hero || {})} />
      <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
        {!hideVideo &&  (
          overviewVideo.imageSrc ? (
            <ImageContainer image={overviewVideo.imageSrc} />
          ) : (
            <VideoProjector
              videoSrc={overviewVideo.src || "/videos/overview.mp4"}
            />
          )
        )}
      </div>
      <FeatureHighlights items={featureHighlights?.items || []} />
      <GuardsDeskAutomation
        title={data.guardsDeskAutomation?.title}
        items={data.guardsDeskAutomation?.items}
      />
      <MediaContentSections items={mediaContent?.items || []} />
      <ClientsTestimonials />
      <FreeTrial />
    </>
  )                           
}

export default WebPortalTemplate


