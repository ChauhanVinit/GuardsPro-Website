"use client"
import React from 'react'
import Image from 'next/image'

const FeatureHighlights = ({ items = [] }) => {
  return (
    <div className='w-full max-w-[983px] mx-auto py-8 lg:py-[120px] px-4'>
      <div className='grid grid-cols-1  md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch'>
        {items.map((feature) => (
          <div key={feature.id} className="w-[281px] mx-auto md:w-auto bg-white py-8 px-6 rounded-3xl md:text-left text-center md:block flex flex-col items-center md:items-start border-2 border-[#C9FAFF] shadow-[0px_30px_40px_0px_#85858514] z-10 h-full gap-6">
            <Image src={feature.icon} alt={feature.title} className='w-12 h-12 md:w-14 md:h-14' />
            <p className='mt-4 md:mt-6 text-sm lg:text-base xl:text-lg 2xl:text-xl  tracking-[-0.5px] font-semibold text-[#1A1A1A]'>{feature.title}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeatureHighlights


