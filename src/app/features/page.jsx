"use client"
import React from 'react'
import Image from 'next/image'
import liveMap from '../../assets/images/Live-Map.png'
import FeatureSection from './FeatureSection'
import FreeTrial from '../components/HomeComponents/FreeTrial'
import FeaturesHero from './FeaturesHero'
import AccordionVideoSection from './AccordionVideoSection'
import LiveMapBanner from './LiveMapBanner'
import MessengerTabs from './MessengerTabs'
import SecurityModulesTabs from './SecurityModulesTabs'
import AdditionalFeaturesGrid from './AdditionalFeaturesGrid'
import ReportsSection from './sections/ReportsSection'
import InvoicesSection from './sections/InvoicesSection'
import AnalyticsSection from './sections/AnalyticsSection'
import ScheduleFeatures from './sections/ScheduleFeatures'
import TimeClockFeatures from './sections/TimeClockFeatures'
import PayrollFeatures from './sections/PayrollFeatures'
import MessengerSection from './sections/MessengerSection'
import SecurityModulesSection from './sections/SecurityModulesSection'

const Features = () => {
  return (
    <>
      <FeaturesHero />
      <ReportsSection />
      <ScheduleFeatures />
      <LiveMapBanner image={liveMap} title={`Track Every Guard in Real Time\n With GPS Tracker`} />
      <TimeClockFeatures />
      <MessengerSection />
      <PayrollFeatures />
      <InvoicesSection />
      <AnalyticsSection />
      <SecurityModulesSection />
      <AdditionalFeaturesGrid title={'Additional Smart Features'} description={"Explore added functionalities that make GuardsPro a truly complete solution."} />
      <FreeTrial />
    </>
  )
}

export default Features