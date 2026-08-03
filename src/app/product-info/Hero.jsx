"use client"
import React from 'react'
import Image from 'next/image'
import BannerBg from '../../assets/images/gwpHeroBg.png'
import ProductInfoBanner from '../../assets/images/Product-Info/Product-Info-Banner.avif'
import Heading from '../utils/Heading'

const Hero = () => {
    return (
        <div className='relative overflow-hidden pt-[80px] lg:pt-[120px] pb-8 lg:pb-10 after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
            <Image src={BannerBg} className='absolute w-full  inset-0 z-10 object-cover object-center' alt='' />
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 relative z-20 mx-auto text-center'>
                <div className="max-w-[760px] mx-auto">
                    <Heading title={`The Complete Platform for Modern Security Management`} />
                </div>
                <p className='text-[18px] leading-[30px] lg:text-[20px] lg:leading-[32px] tracking-[0px] text-[#1A1A1A] font-normal mt-4 lg:mt-6 max-w-[1020px] mx-auto mb-10 xl:mb-16 2xl:mb-20'>GuardsPro unifies guard scheduling, patrol tracking, reporting, and client communication into one powerful platform to help security teams stay connected, work efficiently, and deliver consistent service across every site.</p>
                <Image src={ProductInfoBanner} alt='Product Info Banner' className='w-full max-w-[919px] mx-auto' />
            </div>
        </div>
    )
}

export default Hero
