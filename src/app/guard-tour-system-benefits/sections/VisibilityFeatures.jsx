"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import deliverQuality from '@/assets/images/Deliver Quality.svg'
import ensuredCompliance from '@/assets/images/Ensured Compliance.svg'
import guardSafety from '@/assets/images/Guard Safety.svg'
import promoteProfessionalism from '@/assets/images/Promote Professionalism.svg'
import actionableInsights from '@/assets/images/Actionable Insights.svg'
import increasedProductivity from '@/assets/images/Increased Productivity.svg'

const VisibilityFeatures = () => {
  const featuresData = [
    { icon: deliverQuality, title: 'Deliver Quality', desc: "GuardsPro delivers deep operational insights through report stats, scheduler stats and post site KPIs—helping you refine strategies and uphold security standards." },
    { icon: ensuredCompliance, title: 'Ensured Compliance', desc: "Keep guards aligned with company policies, post orders, and regulations. GuardsPro makes it easy to distribute, track, and verify acknowledgment for all documents, ensuring full transparency and compliance." },
    { icon: guardSafety, title: 'Guard Safety', desc: "Ensure safety with real-time GPS tracking, geofencing, and fall detection. If a guard faces a disruption or alert, managers can instantly locate and dispatch help—promoting a safer, more responsive work environment." },
    { icon: promoteProfessionalism, title: 'Promote Professionalism', desc: "Establish standardized procedures to maintain uniformity in protocols and cultivate a professional environment conducive to growth & cooperation of security guards and managers." },
    { icon: actionableInsights, title: 'Actionable Insights', desc: "Turn operational data into measurable insights. GuardsPro helps identify gaps, analyze patterns, and optimize your patrol strategies—enabling continuous improvement in site security and resource allocation." },
    { icon: increasedProductivity, title: 'Increased Productivity', desc: "By automating manual tasks like time tracking, scheduling, and reporting, GuardsPro frees your staff to focus on mission-critical work. The result? Higher efficiency, better coverage, and improved guard productivity." }
  ]
  return (
    <div className='w-full py-16 md:py-20 bg-[#F9FCFF]'>
      <div className='w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8'>
        <Heading title={'Maximize Post Site Visibility and Operational Control'} className={'!text-center !mt-0'} />
        <p className='mt-4 text-base md:text-xl !leading-8 font-normal text-gray text-center'>GuardsPro’s integrated maps, KPIs, and live monitoring tools offer end-to-end visibility of guards, tours, and incidents—driving accountability and seamless site management.</p>
        <div className='mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {featuresData.map((item, idx) => (
            <div key={idx} className='p-6 md:p-8 rounded-3xl bg-white'>
              <Image src={item.icon} alt={item.title} className='w-12 h-12' />
              <h4 className='mt-6 mb-2 text-lg md:text-xl font-semibold text-dark tracking-[-0.5px]'>{item.title}</h4>
              <p className='text-sm md:text-base font-normal text-gray'>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VisibilityFeatures


