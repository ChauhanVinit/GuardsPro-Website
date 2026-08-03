"use client"
import React from 'react'
import AccordionVideoSection from '../AccordionVideoSection'
import Report from '../../../assets/images/Report-02.svg'
import Schedule from '../../../assets/images/Schedule-05.svg'
import Invoice from '../../../assets/images/Invoice.svg'

const AnalyticsSection = () => {
  const items = [
    { icon: Report, title: 'Report Analytics', desc: "Track incident trends, report status, and performance metrics", videoPath: '/videos/analytic-3.webm' },
    { icon: Schedule, title: 'Schedule Analytics', desc: "Visualize shift allocation and site coverage", videoPath: '/videos/analytic-2.webm' },
    { icon: Invoice, title: 'Invoice Analytics', desc: "Analyze billing, payment trends, and revenue insights", videoPath: '/videos/analytic-3.webm' }
  ]
  return (
    <AccordionVideoSection
      title={`Turn Data Into Strategy With GuardsPro Analytics`}
      description={`Leverage powerful analytics dashboards to uncover patterns and improve operational efficiency.`}
      items={items}
      listOnLeft={false}
      containerBgClass={'bg-white'}/>
  )
}

export default AnalyticsSection


