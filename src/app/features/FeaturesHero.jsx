"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '../utils/Heading'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import BannerBg from '../../assets/images/gwpHeroBg.png'
import featuresBanner from '../../assets/images/Features-Banner-Image.svg'
import Link from 'next/link'

const FeaturesHero = () => {
  return (
    <div className='relative overflow-hidden mb-16 md:mb-24 lg:mb-28 after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
      <Image src={BannerBg} alt='' fill priority className='absolute w-full h-full inset-0 z-10 object-cover object-center' />
      <div className='w-full max-w-[1240px] relative z-20 mx-auto text-center px-4 sm:px-6 md:px-8 pt-28 md:pt-36 lg:pt-44'>
        <Heading title={`Explore Everything GuardsPro Can Do`} className={'!mt-0 !text-[32px] sm:!text-[40px] md:!text-[48px] lg:!text-[56px] !leading-snug !text-dark whitespace-pre-line'} />
        <p className='mt-4 md:mt-6 text-base md:text-xl !leading-8 text-gray font-normal max-w-[808px] mx-auto'>Discover the tools that power modern security operations, including scheduling, reporting, GPS tracking, time management, and client communication, all within one unified platform.</p>
        <div className='flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 md:mt-8 mb-12 md:mb-16 lg:mb-20'>
          <Link href="https://app.guardspro.com/register">
            <Button variant='solid' icon={ArrowRight} iconPosition='right' iconSize='16px'>
              Get Started-It's Free
            </Button>
          </Link>
          <Link href="/demo-request">
            <Button variant='outline' icon={ArrowRight} iconPosition='right' iconSize='16px'>
              View Demo
            </Button>
          </Link>
        </div>
        <Image src={featuresBanner} alt='Features Banner Image' className='w-full h-auto max-w-[1040px] mx-auto' />
      </div>
    </div>
  )
}

export default FeaturesHero


