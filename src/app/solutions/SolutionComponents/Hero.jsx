"use client"
import React from 'react'
import Image from 'next/image'
import BannerBg from '@/assets/images/gwpHeroBg.png'
import defaultImage from '@/assets/images/Corporate-Security-01.png'
import Tag from '@/app/utils/Tag'
import Heading from '@/app/utils/Heading'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import Link from 'next/link'

export default function Hero({
    tag = 'A shield for business’s safety',
    title = 'Employ GuardsPro For Optimal Corporate Security ',
    description = 'Proactively oversee guard activities, analyze incidents and address potential risks. Safeguard your business from unnecessary disruptions, protect valuable assets and foster a secure environment for employees. ',
    primaryCtaText = "Sign Up For Free",
    secondaryCtaText = 'View All Features',
    image = defaultImage,
    bannerBg = BannerBg,
}) {
    return (
        <div className='relative overflow-hidden mb-10 lg:mb-20'>
            <Image src={bannerBg} alt='Hero Background' fill priority className='absolute w-full h-full inset-0 z-10 object-cover object-center' />
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-6 px-4 md:px-8 mx-auto relative z-20 pt-[100px] lg:pt-[160px] pb-[90px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
                <div className='col-span-1 lg:col-span-6 text-left'>
                    <Tag title={tag} className={'!text-[#2944CC] !text-[17px] !leading-[24px]'} />
                    <Heading title={title} />
                    <p className="mt-4 lg:mt-6 lg:mb-12 xl:mt-6 text-left text-[18px] lg:text-[20px] leading-[30px] lg:leading-[32px] text-[#1A1A1A]">
                        {description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 items-center justify-center lg:justify-start">

                        <Link href="https://app.guardspro.com/register" className="w-full sm:w-auto">
                            <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2F4ED8] text-white font-semibold text-sm lg:text-base hover:bg-[#1F3399]">
                                <span className="w-full text-left">
                                    {primaryCtaText}
                                </span>
                            </Button>
                        </Link>

                        <Link href="/guard-tour-system/overview" className="w-full sm:w-auto">
                            <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                <span className="w-full text-left">
                                    {secondaryCtaText}
                                </span>
                            </Button>
                        </Link>

                    </div>
                </div>

                <div className='col-span-1 lg:col-span-6 flex justify-center lg:justify-end'>
                    <Image src={image} alt='Banner Image' className="w-full h-auto lg:w-[560px] lg:h-[550px]"/>
                </div>
            </div>
        </div>
    )
}


