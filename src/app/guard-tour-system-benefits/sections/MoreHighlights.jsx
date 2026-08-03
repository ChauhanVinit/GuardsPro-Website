"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import paperlessManagement from '@/assets/images/Paperless Management.svg'
import clientSatisfaction from '@/assets/images/Client Satisfaction.svg'
import boostProfitability from '@/assets/images/Boost Profitability.svg'

const MoreHighlights = () => {
  return (
    <div className='w-full py-16 md:py-20 max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8'>
      <Heading title={'And That’s Not All- GuardsPro Does Even More!'} className={'!text-center !mt-0'} />
      <p className='mt-4 text-base md:text-xl !leading-8 font-normal text-gray text-center'>GuardsPro goes above and beyond to deliver comprehensive solutions that help you redefine security management.</p>
      <div className='mt-10 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-5'>
        <div className='lg:col-span-6 p-4 rounded-3xl bg-[#FAF9F7]'>
          <video loop preload="auto" autoPlay muted playsInline className="max-w-[511px] mx-auto w-full h-auto rounded-2xl">
            <source src={'/videos/paperless-management.webm'} type="video/webm" />
            Your browser does not support the video tag.
          </video>
          <div className='flex items-center gap-4 mt-6'>
            <Image src={paperlessManagement} className='w-12 h-12' alt='Paperless Management' />
            <p className='font-semibold text-base tracking-[-0.5px] text-dark'>Paperless Management</p>
          </div>
          <p className='mt-2 text-base text-gray font-normal'>Digitize every process—from incident reporting to invoicing. GuardsPro replaces paperwork with streamlined digital workflows, reducing clutter and environmental impact while ensuring instant data accessibility.</p>
        </div>
        <div className='lg:col-span-6'>
          <div className='mb-5 grid grid-cols-1 lg:grid-cols-11 items-center gap-5 p-4 rounded-3xl bg-[#FAF9F7]'>
            <div className='lg:col-span-5'>
              <video loop preload="auto" autoPlay muted playsInline className="w-full h-auto rounded-2xl">
                <source src={'/videos/client-satisfaction.webm'} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className='lg:col-span-6'>
              <div className='flex items-center gap-4'>
                <Image src={clientSatisfaction} className='w-12 h-12' alt='Client Satisfaction' />
                <p className='font-semibold text-base tracking-[-0.5px] text-dark'>Client Satisfaction</p>
              </div>
              <p className='mt-2 text-base text-gray font-normal'>Give clients direct access to reports, photos, and updates via the client portal. Transparency builds trust, ensures quick communication, and elevates client satisfaction.</p>
            </div>
          </div>
          <div className='grid grid-cols-1 lg:grid-cols-11 items-center gap-5 lg:gap-12 p-4 rounded-3xl bg-[#FAF9F7]'>
            <div className='lg:col-span-6 order-2 lg:order-1'>
              <div className='flex items-center gap-4'>
                <Image src={boostProfitability} className='w-12 h-12' alt='Boost Profitability' />
                <p className='font-semibold text-base tracking-[-0.5px] text-dark'>Boost Profitability</p>
              </div>
              <p className='mt-2 text-base text-gray font-normal'>Optimize resources and reduce operational costs through automated scheduling, payroll-ready time logs, and data-driven decisions. GuardsPro not only increases efficiency but also maximizes profitability.</p>
            </div>
            <div className='lg:col-span-5 order-1 lg:order-2'>
              <video loop preload="auto" autoPlay muted playsInline className="w-full h-auto rounded-2xl">
                <source src={'/videos/boost-profitability.webm'} type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MoreHighlights


