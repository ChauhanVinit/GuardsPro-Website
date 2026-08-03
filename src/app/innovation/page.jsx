"use client"
import React from 'react'
import Hero from '../components/Innovation/Hero'
import FreeTrial from '../components/HomeComponents/FreeTrial'
import Image from 'next/image'
import Heading from '../utils/Heading'
import heroImage from '../../assets/images/Inovation/Innovation-img-2.avif'
import heroImage1 from '../../assets/images/Inovation/Innovation-img-1.avif'
import BackOfficeDashboard from '../product-info/BackOfficeDashboard'
import check from '@/assets/images/tick-03.svg'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'

const Innovation = () => {
    const dashboardFeatures = [
        {
            description: 'Back-Office Dashboard – Oversee and optimize every operation.'
        },
        {
            description: 'Guard Web & Mobile App – Empower guards to perform and report.'
        },
        {
            description: 'Boost Security Guard Productivity Beyond Limits'
        },
        
    ];
    return (
        <>
            <Hero />
            {/* <BackOfficeDashboard data={dashboardFeatures} title="Unified Interface To Manage It All" /> */}

            <div className='w-full py-10 xl:py-16 2xl:py-20 bg-[#F5FAFF]'>
                <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
                    <div className='grid grid-cols-12 items-center gap-8 2xl:gap-16'>
                        <div className='col-span-12 lg:col-span-6'>
                            <Image src={heroImage1} alt='dashboard image' className='w-full h-auto object-cover' />
                        </div>
                        <div className='col-span-12 lg:col-span-6 sm:text-center lg:text-left'>
                            <p className="text-sm sm:text-base font-semibold text-[#2944CC] mb-2">
                                <span className="relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                                    Web & Mobile Application
                                </span>
                            </p>
                            <Heading title={`Unified Interface To Manage It All`} className={'lg:!whitespace-pre-line !mt-0'} />
                            <p className='text-[#333333] text-sm lg:text-base font-normal mt-4 lg:mt-6 mb-6'>Give clients direct access to their site’s performance and activity through the GuardsPro web portal.</p>

                                {dashboardFeatures.map((feature, index) => (
                                    <div key={index} className={`flex items-start gap-3 sm:gap-4 ${
                                        index !== dashboardFeatures.length - 1 ? "mb-4" : ""
                                        }`}>
                                        <Image src={check} alt="check" className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0"/>
                                        <p className="text-[24px] sm:text-[18px] leading-[32px] tracking-[0%] text-[#1A1A1A]">
                                        {feature.description}
                                        </p>
                                    </div>
                                    ))}
                                <div className="mt-6 sm:mt-8">
                                    <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto">
                                        Download Guide
                                    </Button>
                                </div>

                            </div>
                        
                    </div>
                </div>
            </div>

            <div className='w-full py-10 xl:py-16 2xl:py-20 bg-[#F5FAFF]'>
                <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
                    <div className='grid grid-cols-12 items-center gap-8 2xl:gap-10'>
                        <div className='col-span-12 lg:col-span-6 sm:text-center lg:text-left'>
                            <Heading title={`Empowering Data-Driven Security Decisions`} className={'lg:!whitespace-pre-line !mt-0'} />
                            <p className='text-[#333333] text-sm lg:text-base font-normal mt-4 lg:mt-6'>GuardsPro transforms how security data is collected, analyzed, and utilized. Its powerful automation tools help managers make informed decisions backed by real-time insights. From tracking guard performance and incident patterns to optimizing patrol efficiency, GuardsPro ensures your operations are always proactive and precise.</p>
                        </div>
                        <div className='col-span-12 lg:col-span-6'>
                            <Image src={heroImage} alt='dashboard image' className='w-full h-auto object-cover' />
                        </div>
                    </div>
                </div>
            </div>
            <FreeTrial />
        </>
    )
}

export default Innovation