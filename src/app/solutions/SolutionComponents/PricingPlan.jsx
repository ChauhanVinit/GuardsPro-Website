"use client"
import React from 'react'
import Heading from '@/app/utils/Heading'
import Button from '@/app/utils/Button'
import { ArrowDown, ArrowRight } from '@/app/data/hugeicons'
import Link from 'next/link'

export default function PricingPlan({
    eyebrow = 'Explore Our Recommended Plans',
    heading = 'Choose The Plan That Best\n Aligns With Your Needs',
    description = 'In a world where it is almost impossible to find exactly what you’re looking for, GuardsPro offers you various options that best suit your organization’s security needs.',
    ctaText = 'View All Plans',
    card = {
        title: 'Essential',
        subtitle: 'Simple & Affordable',
        price: '$7',
        priceNote: '/ monthly',
        priceSub: 'per user',
        creditText: '550 credits up to 3 users',
        upgradeText: 'Upgrade Now',
    },
}) {
    return (
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] lg:px-10 2xl:px-[60px] px-4 mx-auto mt-6 lg:mt-0 py-[32px] lg:py-[80px] rounded-4xl bg-[#F5F9FF] grid grid-cols-1 lg:grid-cols-11 gap-10 lg:gap-0 items-center">
            <div className='col-span-1 lg:col-span-6 lg:text-left'>
                <h5 className={`text-[17px] leading-[24px] 2xl:text-lg text-[#0057C2] tracking-[-0.5px] font-semibold relative pl-5
                    before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                    before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]`}>
                    {eyebrow}
                </h5>
                <h2 className={`mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize`}>{heading}</h2>
                <p className='text-sm xl:text-base 2xl:text-lg text-[#333333] font-normal mt-4 xl:mt-6'>{description}</p>
                <div className='flex items-center justify-center lg:justify-start mt-8 md:mt-10'>
                    <Link href="/pricing" className="w-full sm:w-auto">
                        <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                            <span className="w-full text-left">
                                {ctaText}
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
            <div className='col-span-1 hidden lg:block'></div>
            <div className="col-span-1 lg:col-span-4 rounded-2xl bg-[linear-gradient(to_bottom,#5688F1_0%,#FFFFFF00_100%)] p-[1px] max-w-[400px] mx-auto lg:mx-0 lg:max-w-full">
                <div className="rounded-2xl bg-[#F5F9FF] w-full h-full  ">
                    <div className="w-full h-full   rounded-2xl bg-[linear-gradient(to_bottom,#C7D9FF_0%,rgba(255,255,255,0)_58%)] p-6 md:p-10 xl:p-14 text-center">
                        <h3 className='text-2xl xl:text-3xl 2xl:text-[32px] 2xl:!leading-10 font-semibold tracking-[-1px] text-primary mb-2'>{card.title}</h3>
                        <h4 className='text-sm xl:text-base 2xl:text-lg font-semibold text-[#344054] mb-8'>{card.subtitle}</h4>
                        <div className='flex items-center justify-center gap-4 mb-8'>
                            <h2 className='text-4xl 2xl:text-5xl 2xl:!leading-14 tracking-[-1px] text-brand font-semibold'>{card.price}</h2>
                            <div>
                                <p className='text-sm 2xl:text-base tracking-[-0.5px] text-[#666666] font-semibold'>{card.priceNote}</p>
                                <p className='text-sm xl:text-base 2xl:text-lg  text-[#333333] font-normal'>{card.priceSub}</p>
                            </div>
                        </div>
                        <div className='flex items-center  justify-center mt-10'>
                            <Link href='/pricing'>
                                <Button variant='solid' icon={ArrowRight} iconPosition='right' iconSize='16px' className='hover:bg-[#1F3399]'>
                                    {card.upgradeText}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


