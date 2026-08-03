"use client"
import React from 'react'
import Image from 'next/image'
import BannerBg from '../../../assets/images/gwpHeroBg.png'
import Heading from '../../utils/Heading'

const Hero = () => {
    return (
        <div className='relative overflow-hidden pt-28 lg:pt-[182px] pb-10 xl:pb-16 2xl:pb-20 after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
            <Image src={BannerBg} className='absolute w-full inset-0 z-10 object-cover object-center' alt='Main Banner' />
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20  text-center '>
                <Heading title={'Frequently Asked Questions'} className={'!mt-0  text-3xl lg:!text-4xl xl:!text-5xl 2xl:!text-[56px] !leading-[1.15]'} />
                <p className='text-base xl:text-lg 2xl:text-xl  text-gray font-normal mt-4 md:mt-6'>Answers to all your frequently asked questions.</p>
            </div>
        </div>
    )
}

export default Hero