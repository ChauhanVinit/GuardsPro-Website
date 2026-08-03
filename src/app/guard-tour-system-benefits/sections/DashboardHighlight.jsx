"use client"
import React from 'react'
import Image from 'next/image'
import dashboardImg from '@/assets/images/dashboard-01.png'
import simpleImplementation from '@/assets/images/Simple Implementation.svg'
import improvedPerformance from '@/assets/images/Improved Performance.svg'

const DashboardHighlight = () => {
  return (
    <div className='w-full max-w-[1200px] mx-auto bg-gradient-to-r from-[#1F95FF] to-[#004EAE] mb-12 md:mb-16 lg:mb-20 grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-14 px-6 md:px-[50px] pt-8 md:pt-[50px] rounded-4xl'>
      <div className="lg:col-span-6 order-2 lg:order-1 flex items-end justify-center">
        <Image src={dashboardImg} alt="dashboard image" className="object-center w-full max-w-[670px] mx-auto mb-[-12px]" />
      </div>
      <div className="lg:col-span-4 order-1 lg:order-2 pb-2">
        <div className='flex items-center gap-4 md:gap-6 mb-3 md:mb-4'>
          <Image src={simpleImplementation} className='w-10 h-10 md:w-12 md:h-12' alt='' />
          <h4 className='text-lg md:text-xl font-semibold tracking-[-0.5px] text-white'>Simple Implementation</h4>
        </div>
        <p className='text-sm md:text-base font-normal text-white'>GuardsPro’s web dashboard and mobile app are intuitive, customizable, and require no extensive training or setup costs. Get your security team onboard in hours, not weeks—with a seamless transition from paper-based to digital operations.</p>
        <div className='mt-6 md:mt-8 flex items-center gap-4 md:gap-6 mb-3 md:mb-4'>
          <Image src={improvedPerformance} className='w-10 h-10 md:w-12 md:h-12' alt='' />
          <h4 className='text-lg md:text-xl font-semibold tracking-[-0.5px] text-white'>Improved Performance</h4>
        </div>
        <p className='text-sm md:text-base font-normal text-white'>Access detailed Time Clock and KPI data to track shift attendance, breaks, and performance across tasks, reports, and site tours. This performance visibility encourages accountability and continuous improvement across your team.</p>
      </div>
    </div>
  )
}

export default DashboardHighlight


