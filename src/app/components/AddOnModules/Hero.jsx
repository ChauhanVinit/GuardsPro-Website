"use client"
import React from 'react'
import Image from 'next/image'
import addonmodules from '../../../assets/images/add-on-modules.png'
import BannerBg from '../../../assets/images/gwpHeroBg.png'
import semiCircA from '../../../assets/images/semi-circ-02.png'
import semiCircB from '../../../assets/images/semi-circ-03.png'
const Hero = () => {
    return (
        <div className='relative overflow-hidden mb-8 lg:mb-14 xl:mb-20 2xl:mb-32'>
            <Image src={BannerBg} alt='' fill priority className='absolute w-full h-full inset-0 z-10 object-cover object-center' />
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20  sm:px-6 md:px-8 pt-28 md:pt-40 lg:pt-52 pb-10 xl:pb-16 2xl:pb-20 text-center'>
                <h1 className='text-2xl  md:text-[28px] lg:text-[34px] xl:text-[40px] 2xl:text-[52px] text-dark font-semibold mb-4 xl:mb-6 leading-[1.2] tracking-[-1px]'>Unlock GuardsPro's Full<br /> Potential With Add-On Modules</h1>
                <p className='text-sm lg:text-base xl:text-lg 2xl:text-xl text-gray font-normal mb-6 xl:mb-10 max-w-[670px] mx-auto'>Maximize your security team’s efficiency with GuardsPro’s add-on modules. Streamline scheduling, payroll, visitor tracking, vehicle patrols, dispatch, and more—manage operations anytime, anywhere from the Guard Web Portal.</p>
                <Image src={addonmodules} alt='add on modules banner image' className='w-full h-auto max-w-[1000px] md:max-w-full mx-auto mt-6 md:mt-8' />
                <Image src={semiCircA} alt='' aria-hidden className='hidden lg:block w-8 h-8 sm:w-10 sm:h-10 absolute top-24 md:top-40 left-2 md:left-0' />
                <Image src={semiCircB} alt='' aria-hidden className='hidden lg:block w-6 h-6 sm:w-[30px] sm:h-[30px] absolute top-56 md:top-80 right-2 md:right-0' />
            </div>

        </div>
    )
}

export default Hero