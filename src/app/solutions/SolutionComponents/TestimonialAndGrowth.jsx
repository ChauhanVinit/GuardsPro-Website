"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import anequim from '@/assets/images/anequim.svg'
import person from '@/assets/images/person-01.svg'
import Link from 'next/link'

export default function TestimonialAndGrowth({
    testimonial = {
        logo: anequim,
        text: 'GuardsPro has become an indispensable asset for our business’s security. Its intuitive platform not only saves us considerable amount of time and hassle and provides real-time insights into on-site activities and incidents which brings effectiveness into security operations and also enables us to minimize and control potential threats to a great extent. GuardsPro fits perfectly with our business standards!',
        personImage: person,
        name: 'Jamal A.',
        position: 'Project Director',
        org: '47 Security',
    },
    growth = {
        eyebrow: 'To ensure optimal security while also fostering growth',
        heading: 'We Believe That Your\n Growth Is Our Success',
        description: 'At GuardsPro, we recognize that ensuring the guard management system’s efficacy is not enough. What truly matters is its impact on your business’s growth. We measure our success not just by streamlining security operations but also helping your organization grow.',
        ctaText: 'View All features',
    },
}) {
    return (
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto lg:py-16 xl:py-20 2xl:py-[80px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0'>
            <div className='col-span-1 lg:col-span-5 p-8 bg-[#F5FDFF] rounded-[40px]'>
                <Image src={testimonial.logo} className='w-auto h-10' alt='testimonial logo' />
                <p className='text-sm xl:text-base 2xl:text-lg text-[#1A1A1A] font-normal mt-4 xl:mt-6'>{testimonial.text}</p>
                <div className='w-14 h-[3px] bg-[#D0D5DD] my-6'></div>
                <div className='flex items-center gap-4'>
                    <Image src={testimonial.personImage} alt='Personal Image' className='w-[60px] h-[60px]' />
                    <div>
                        <h3 className='text-base xl:text-lg 2xl:text-xl !leading-[30px] jakarta-sans font-bold text-black'>{testimonial.name}</h3>
                        <p className='text-base xl:text-lg !leading-7 jakarta-sans font-medium text-[#667085]'>{testimonial.position}</p>
                        <p className='text-base xl:text-lg text-[18px] !leading-7 jakarta-sans font-medium text-[#667085]'>{testimonial.org}</p>
                    </div>
                </div>
            </div>
            <div className='col-span-1 hidden lg:block'></div>
            <div className='col-span-1 lg:col-span-6 lg:text-left'>
                <h5 className="text-[17px] leading-[24px] 2xl:text-lg text-brand tracking-[-0.5px] font-semibold relative pl-5
                    before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                    before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]">
                    {growth.eyebrow}
                </h5>
                <h2 className={`mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize`}>{growth.heading}</h2>
                <p className='text-sm xl:text-base 2xl:text-lg text-[#333333] font-normal mt-4 xl:mt-6'>{growth.description}</p>
                <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-6 md:mt-8'>
                    <Link href="/demo-request" className="w-full sm:w-auto">
                        <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                            <span className="w-full text-left">
                                {growth.ctaText}
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}


