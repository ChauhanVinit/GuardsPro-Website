'use client'
import React from 'react'
import heroImage1 from '@/assets/images/dash1.png'
import heroImage2 from '@/assets/images/dash2.png'
import heroImage3 from '@/assets/images/dash3.png'
import Image from 'next/image'
import { ArrowUpRight } from "@/app/data/hugeicons";
import Link from 'next/link'
const Platforms = () => {
    const platforms = [
        {
            title: 'Back Office Dashboard',
            description: 'Provide guards with the essential tools to clock in and out, conduct site tours, scan tour tags.',
            image: heroImage1,
            path: '/back-office-dashboard/overview'
        },
        {
            title: 'Guard Web Portal',
            description: 'Provide guards with the essential tools to clock in and out, conduct site tours, scan tour tags.',
            image: heroImage2,
            path: '/guard-web-portal'
        },
        {
            title: 'Client Web Portal',
            description: 'Provide guards with the essential tools to clock in and out, conduct site tours, scan tour tags.',
            image: heroImage3,
            path: '/client-portal'
        }
    ];
    return (
        <div className='relative xs:container xl:max-w-[1240px] mx-auto px-4 xs:px-0 py-8 lg:py-10 xl:py-20'>
            <p className='flex items-center justify-center gap-3 text-center font-semibold mb-2 text-brand text-lg xl:text-xl xl:leading-7 uppercase  tracking-[-0.5px]'>
                <span className='h-2 w-2  bg-[#1F95FF] rounded-[2.96px]  inline-block'></span>
                Great solution great excellence
                <span className='h-2 w-2  bg-[#1F95FF] rounded-[2.96px] inline-block'></span>
            </p>
            <h2 className='text-center text-[32px] !leading-10 xl:text-[40px]  xl:!leading-[1.2] tracking-[-1px] font-semibold text-primary mb-8 lg:mb-20'>
                Our main platform can made management easier
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {platforms.map((platform, index) => (
                    <Link href={platform.path} key={index} className="col-span-1 lg:col-span-4">
                        <div className="w-full max-w-xl mx-auto relative ">
                            <Image src={platform.image} alt={platform.title} className="rounded-4xl aspect-[4/5] object-cover object-left w-full h-auto"/>
                        </div>

                        <div className='flex gap-4 items-start justify-between mt-8 pl-4'>
                            <div>
                                <h3 className="text-xl leading-7 xl:text-2xl xl:!leading-8 font-semibold text-dark mb-4  sm:text-center lg:text-left"
                                >{platform.title}</h3>
                                <p className="text-base text-[#666666] font-normal sm:text-center lg:text-left">{platform.description}</p>
                            </div>
                            <div className="ml-auto h-10 min-w-10 rounded-full inline-flex items-center justify-center border border-[#B4BBCC] ">
                                <ArrowUpRight size="16px" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default Platforms