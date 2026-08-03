"use client"
import React from 'react'
import AccordionVideoSection from '../AccordionVideoSection'
import GeneralReportsIcon from '../../../assets/images/General Reports.svg'
import IncidentReportsIcon from '../../../assets/images/Incident Reports.svg'
import StandardReportsIcon from '../../../assets/images/Shift Exchange.svg'

const ReportsSection = () => {
  const items = [
    { icon: GeneralReportsIcon, title: 'General Reports', desc: "Monitor daily operations, attendance, site tours, and assigned task status with complete transparency.", videoPath: '/videos/general-report.webm' },
    { icon: IncidentReportsIcon, title: 'Incident Reports', desc: "Log and analyze security incidents to improve response strategies. Capture detailed reports with notes, photos, timestamps, etc. to maintain accurate records.", videoPath: '/videos/incident-report.webm' },
    { icon: StandardReportsIcon, title: 'Standard Reports', desc: "Create custom standard reports for your guards to address the specific requirements of your client's post sites, and share them with you in real-time.", videoPath: '/videos/standard-report.webm' }
  ]
  return (
    <AccordionVideoSection
      title={'Make Smarter Decisions With Real-Time Security Reporting'}
      description={'Generate accurate, real-time reports using GuardsPro’s advanced reporting software. Access detailed insights on patrols, incidents, and site performance to optimize guard accountability and risk response.'}
      items={items}
      listOnLeft={true}
      containerBgClass={'bg-[#FAFAFA]'}/>
  )
}

export default ReportsSection


