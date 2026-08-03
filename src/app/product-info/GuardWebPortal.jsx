"use client"
import React from 'react'
import Image from 'next/image'
import GWP from '../../assets/images/Product-Info/Product-Info-GWP.avif'
import { ArrowRight } from '@/app/data/hugeicons'
import Button from '@/app/utils/Button'

const GuardWebPortal = () => {
    return (
        <div className='w-full py-8 xl:py-16 2xl:py-20 bg-[#FFFCF5]'>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto grid grid-cols-12 items-center gap-8 lg:gap-10 xl:gap-16'>
                <div className='col-span-12 lg:col-span-6 order-2 lg:order-1'>
                    <p className="text-[17px] tracking-[0px] font-semibold text-[#2944CC] mb-2">
                        <span className="relative px-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                            Guard Web Portal
                        </span>
                    </p>
                    <h3 className="figtree text-[28px] leading-[36px] lg:text-[32px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold mb-4 xl:mb-6">Empower Guards With Full Operational Control Access</h3>
                    <p className="text-[18px] leading-[30px] lg:text-[20px] lg:leading-[32px] tracking-[0px] text-[#333333] font-normal">Centralize your guards’ daily workflows in one intuitive web interface. Guards can confirm shifts, check in/out, file reports, review policies, access post orders, and more — all while improving accountability and response times.</p>
                    <div className="mt-6 lg:mt-8 w-full lg:w-auto">
                        <a
                            href="https://www.guardspro.com/pdf/guard-web-portal.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full lg:w-auto"
                        >
                            <Button
                            variant="outline"
                            icon={ArrowRight}
                            iconColor={'#667085'}
                            iconPosition="right"
                            iconSize="16px"
                            className="
                                w-full lg:w-auto
                                flex items-center justify-between lg:justify-center
                                !rounded-[100px]
                                !py-[14px]
                                !min-w-[180px]
                                !jakarta-sans
                                text-[17px] leading-[20px]
                                tracking-[0px]
                                text-[#1D2939]
                                font-semibold
                                hover:text-white hover:bg-[#0C2459]
                            "
                            >
                            Download Guide
                            </Button>
                        </a>
                        </div>
                </div>
                <div className='col-span-12 lg:col-span-6 order-1 lg:order-2'>
                    <Image src={GWP} className='object-cover w-full h-auto' alt='Guard Web Portal' />
                </div>
            </div>
        </div>
    )
}

export default GuardWebPortal
