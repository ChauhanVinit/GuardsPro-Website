"use client"
import React from 'react'
import FeatureSection from '../FeatureSection'
import DetailedTimelogs from '../../../assets/images/Detailed Time logs.svg'
import AccurateTimeCards from '../../../assets/images/Accurate Time Cards.svg'
import CustomizeBreaks from '../../../assets/images/Customize Breaks.svg'

const TimeClockFeatures = () => {
  const cards = [
    { icon: DetailedTimelogs, title: 'Detailed Time logs', desc: "View detailed time logs and shift summaries for every guard shift." },
    { icon: AccurateTimeCards, title: 'Accurate Time Cards', desc: "Auto-generate accurate time cards for payroll processing." },
    { icon: CustomizeBreaks, title: 'Customize Breaks', desc: 'Set paid or unpaid breaks for better shift management.' }
  ]
  return (
    <FeatureSection
      videoSrc="/videos/time-clock-feat.webm"
      tag="Time Clock"
      heading={'Simplify Time Management With GuardsPro Time Clock'}
      description="Automate attendance and timesheets to ensure accuracy and prevent time fraud. Generate payroll and invoices directly from digital time logs to save time and resources."
      buttonText="View All Features"
      buttonLink="/features"
      cards={cards}
      reverse={true}/>
  )
}

export default TimeClockFeatures


