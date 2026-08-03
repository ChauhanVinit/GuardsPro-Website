"use client"
import React from 'react'
import Image from 'next/image'
import LiveData from '@/assets/images/Live-Data.svg'
import ReportCreation from '@/assets/images/Report-Creation.svg'
import TailoredReports from '@/assets/images/Tailored-Reports.svg'

const ActionableIntelligence = ({
  heading = 'Empower Your Team With Actionable Security Intelligence',
  benefitsData = [
    { id: 1, icon: TailoredReports, title: 'Standardized and Tailored Reports', description: 'Optimize your reporting process with GuardsPro, ensuring powerful benchmarking. Our reports support photos, GPS locations, and time stamps for comprehensive documentation.' },
    { id: 2, icon: ReportCreation, title: 'Report Creation and Customization', description: 'Customize reports according to your preferences and client requirements. Access live data to make informed choices, ensuring accurate and relevant reporting.' },
    { id: 3, icon: LiveData, title: 'Live Data for Constant Visibility', description: 'Stay continuously informed about client sites with real-time reports submitted by on-site guards. Easily access, edit, and approve reports for seamless sharing with your clients.' },
  ],
}) => {

  return (
    <div className='w-full bg-[#F5FAFF] px-4 py-8 lg:py-20'>
      <div className='max-w-6xl mx-auto'>
        <h3 className="text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">{heading}</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-[60px]'>
          {benefitsData.map((benefit) => (
            <div key={benefit.id} className="bg-[#FFFFFF] p-8 rounded-[32px] gap-10 shadow-[0px_2px_10px_0px_#0D287A14] transition">
              <Image src={benefit.icon} alt={benefit.title} className='w-12 h-12' />
              
              <h3 className="mt-6 text-[20px] leading-[28px] tracking-[0px] font-semibold text-[#1A1A1A]">
                {benefit.title}
              </h3>
              
              <p className="mt-3 text-[16px] leading-[24px] tracking-[0px] text-[#666666]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ActionableIntelligence


