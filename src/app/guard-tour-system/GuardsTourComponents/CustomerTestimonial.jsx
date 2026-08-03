"use client"
import React from 'react'
import Image from 'next/image'
import SecurityGuardImage from '@/assets/images/Security-guard-01.png'

const CustomerTestimonial = ({
  image = SecurityGuardImage,
  quote = "GuardsPro has become an indispensable asset for our business's security. Its intuitive platform not only saves us considerable amount of time and hassle and provides real-time insights into on-site activities and incidents which brings effectiveness into security operations.",
  name = 'Jamal A.',
  org = 'Defender Security Services',
}) => {
  return (
    <div className='w-full bg-[#F0F9FA] xl:px-0 px-4 py-8 sm:py-10 lg:py-16 xl:py-20 2xl:py-[120px]'>
      <div className='w-full xl:px-6 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px]  mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-4 items-center'>
        <div className='col-span-1 lg:col-span-4'>
          <Image src={image} alt='Security Guard' className='w-full max-w-[320px] sm:max-w-[405px] mx-auto lg:mx-0' />
        </div>
        <div className='hidden lg:block col-span-1'></div>
        <div className='col-span-1 lg:col-span-7'>
          <p className="mb-6 sm:mb-8 lg:mb-10 text-[24px] leading-[32px] tracking-[-1px] font-semibold text-[#1A1A1A] xl:text-[32px] xl:leading-[40px]">{quote}</p>
          <div className='pl-4 sm:pl-5 border-l border-[#000000]'>
            <h3 className='text-[20px] leading-[28px] tracking-[-0.5px] font-semibold text-[#1A1A1A]'>{name}</h3>
            <p className="text-[16px] leading-[24px] tracking-[-0.5px] text-[#666666] font-semibold">{org}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CustomerTestimonial


