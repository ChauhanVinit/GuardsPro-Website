"use client"
import React from 'react'
import Image from 'next/image'
import BannerBg from '../../../assets/images/gwpHeroBg.png'
import demoBanner from '../../../assets/images/Demo-Banner-Image.png'
const Hero = () => {
    return (
        <div className='relative overflow-hidden py-[60px]'>
            <Image src={BannerBg} className='absolute w-full h-full; inset-0 z-10 object-cover object-center' alt='Background Image' />
            <div className='max-w-[1240px] mx-auto relative z-20 lg:py-[6vw] py-12 text-center'>
                <Image src={demoBanner} alt='Demo banner image' className='max-w-full mx-auto' />
            </div>
        </div>
    )
}
                         
export default Hero