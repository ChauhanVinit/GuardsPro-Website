"use client"
import React from 'react'
import Image from 'next/image'
import BringTransparency from '@/assets/images/Bring-Transparency.svg'
import FacilitatePrompt from '@/assets/images/Facilitate-Prompt.svg'
import CustomReports from '@/assets/images/Custom-Reports.svg'

const FeaturesHighlights = ({
  featuresData = [
    { id: 1, icon: BringTransparency, title: 'Bring Transparency Into Site Activities And Incidents' },
    { id: 2, icon: FacilitatePrompt, title: `Facilitate Prompt Resolution Of Security Incidents On\n Site` },
    { id: 3, icon: CustomReports, title: 'Create Over 25+ Custom Reports Within The System' },
  ],
}) => {

  return (
    <div className="md:px-0 px-4 bg-white z-10 pt-8 pb-8 lg:pt-[80px] lg:pb-[80px]">
      <div className='w-full md:max-w-[1020px] mx-auto'>
        <div className='flex flex-col md:flex-row lg:items-center gap-4 md:gap-6 lg:gap-8 xl:gap-12 2xl:gap-[70px]'>
          {featuresData.map((feature) => (
            <div key={feature.id} className='w-[281px] mx-auto md:w-auto flex-1 bg-white lg:py-8 lg:px-6 py-4 px-4 lg:rounded-3xl rounded-2xl border-2 border-[#C9FAFF] shadow-[0_30px_40px_0_rgba(133,133,133,0.08)] z-10'>
              <Image src={feature.icon} alt={feature.title} className='lg:w-14 lg:h-14 w-10 h-10 lg:mx-0'/>

              <p className="mt-4 lg:mt-6 text-[20px] leading-[28px] tracking-[-0.5px] font-semibold text-[#1A1A1A] lg:text-left lg:whitespace-pre-line capitalize">
                {feature.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeaturesHighlights


