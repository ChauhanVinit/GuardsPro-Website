"use client"
import React from 'react'
import Image from 'next/image'
import BannerBg from '../../../assets/images/gwpHeroBg.png'
import innovation from '../../../assets/images/Inovation/Innovation-Banner-Image.avif'
const Hero = () => {
    return (
        <div className='relative overflow-hidden pt-24 lg:pt-32 pb-10 xl:pb-16 2xl::pb-20'>
            <Image src={BannerBg} className='absolute w-full h-full inset-0 z-10 object-cover object-center' alt='Main Banner' />
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20 text-center'>
                <h1 className='text-3xl lg:text-4xl xl:text-5xl 2xl:text-[52px] text-dark font-semibold mb-4 lg:mb-6 leading-tight lg:leading-[1.2] tracking-[-1px]'>
                    Innovating The Future Of<br className='hidden lg:block' /> Security Guard Management
                </h1>
                <p className='text-base xl:text-lg 2xl:text-xl text-gray font-normal mb-10 xl:mb-16 2xl:mb-20 lg:max-w-[750px] mx-auto'>
                    In response to the dynamic nature of innovations, GuardsPro prioritizes adaptability to meet clients’ evolving needs and industry trends, securing sites with its feature-rich interface.
                </p>
                <Image src={innovation} alt='innovation banner image' className='w-full h-auto mx-auto max-w-[919px]' />
            </div>
        </div>
    )
}

export default Hero