"use client"
import React from 'react'
import FeatureSection from '../FeatureSection'
import ScheduleIcon from '../../../assets/images/Schedule-04.svg'
import shiftTemplates from '../../../assets/images/Shift Templates.svg'
import attendance from '../../../assets/images/Attendance-04.svg'
import shiftStatus from '../../../assets/images/Shift Status.svg'
import openShifts from '../../../assets/images/Open Shifts.svg'
import shiftExchange from '../../../assets/images/Shift Exchange.svg'


const ScheduleFeatures = () => {
  const cards = [
    { icon: ScheduleIcon, title: 'Schedule', desc: 'Schedule shifts in advance with complete visibility across sites and teams.' },
    { icon: shiftTemplates, title: 'Shift Templates', desc: "Reuse saved shift templates to save time on recurring schedules." },
    { icon: attendance, title: 'Attendance', desc: "Monitor attendance and reconcile hours instantly with real-time data." },
    { icon: shiftStatus, title: 'Shift Status', desc: 'Enable shift swaps with manager approval while maintaining coverage.' },
    { icon: openShifts, title: 'Open Shifts', desc: 'Empower guards to pick open shifts conveniently through the app.' },
    { icon: shiftExchange, title: 'Shift Exchange', desc: 'Guards can swap shifts; admins approve or reject requests easily.' }
  ]
  return (
    <FeatureSection
      videoSrc="/videos/schedule-feat.webm"
      tag="Schedule"
      heading={`Automate Your Security\n Guard Scheduling Process`}
      description="Simplify workforce management using GuardsPro’s intelligent scheduler. Create, assign, and manage shifts effortlessly — aligning guard availability, skill sets, and client requirements for seamless coverage."
      buttonText="View All Features"
      buttonLink="/features"
      cards={cards}/>
  )
}

export default ScheduleFeatures


