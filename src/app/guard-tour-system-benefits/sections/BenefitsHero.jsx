"use client"
import React from 'react'
import Image from 'next/image'
import BannerBg from '@/assets/images/gwpHeroBg.png'
import benefitsBanner from '@/assets/images/Benefits-banner.png'
import Heading from '@/app/utils/Heading'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import Link from 'next/link'

const BenefitsHero = () => {
  return (
    <div className='relative overflow-hidden mb-16 md:mb-24 lg:mb-28 after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
      <Image src={BannerBg} alt='' fill priority className='absolute w-full h-full inset-0 z-10 object-cover object-center' />
      <div className='max-w-[1240px] mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-11 items-start px-4 sm:px-6 md:px-8 pt-28 md:pt-36 lg:pt-44'>
        <div className='lg:col-span-5 text-center lg:text-left'>
          <h1 className='mt-4 text-[40px] lg:text-[56px] leading-[48px] lg:leading-[64px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize'>Unlock GuardsPro: Discover The Benefits</h1>
          <p className='mt-4 md:mt-6 text-base md:text-xl !leading-8 font-normal text-gray'>Trusted by 1,500+ private patrol companies worldwide, GuardsPro delivers an all-in-one security guard management system designed to simplify, scale, and strengthen operations. With a comprehensive suite of tools , it stands out as the most  reliable solution in physical security management.</p>
          <div className='flex flex-wrap gap-3 sm:gap-4 mt-6 md:mt-8 justify-center lg:justify-start'>
            
            <Link href="https://app.guardspro.com/register" className="w-full sm:w-auto">
              <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2944CC] text-white font-semibold text-[16px] md:text-[17px] hover:bg-[#1F3399]">
                <span className="w-full text-left">
                  Sign Up For Free
                </span>
              </Button>
            </Link>

            <Link href='/demo-request' className="w-full sm:w-auto">
              <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                <span className="w-full text-left">
                  View Demo
                </span>
              </Button>
            </Link>
        
          </div>
        </div>
        <div className='hidden lg:block lg:col-span-1' />
        <div className='lg:col-span-5 mt-10 lg:mt-0'>
          <Image src={benefitsBanner} alt='' className='object-cover w-full h-auto' />
        </div>
      </div>
    </div>
  )
}

export default BenefitsHero


