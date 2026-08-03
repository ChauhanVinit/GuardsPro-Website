"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from '@/app/data/hugeicons'
import guardsMobileapp from '@/assets/images/About-Us/appMedia1.avif'
import clientMobileapp from '@/assets/images/About-Us/appMedia2.avif'
import AppStoreUpdatedIcon from '../../assets/images/Appstore-Updated-Icon.svg'
import PlayStoreUpdatedIcon from '../../assets/images/Playstore-Updated-Icon.svg'
import PlayStoreUpdatedhoverIcon from '../../assets/images/Playstore-Updated-Hover-Icon.svg'
import adminMobileapp from "@/assets/images/About-Us/Home-Admin-Mobile-App.avif";
import Tag from "@/app/utils/Tag";
import Button from "@/app/utils/Button";

const appStoreUrl = 'https://apps.apple.com/in/app/guardspro-admin-app/id6753790000'
const playStoreUrl = 'https://play.google.com/store/apps/details?id=app.guardsproadmin&hl=en'
const appsData = [
    {
        subtitle: 'Guard Mobile App',
        title: 'Optimize On-Site Guard Efficiency Anytime, Anywhere',
        description: 'Take full control of security operations with GuardsPro’s mobile app for guards on iOS and Android. Enable guards to submit reports, clock in/out, access assignments, and stay connected — even in the field — ensuring real-time visibility and faster response to incidents.',
        image: guardsMobileapp,
        link: "https://www.guardspro.com/pdf/guard-mobile-app.pdf",
    },
    {
        subtitle: 'Client Mobile App',
        title: 'Real-Time Updates and Communication at Clients Fingertips',
        description: 'Build stronger client trust with real-time insights into their site’s safety. Clients can view reports, monitor patrols, track incidents, and access schedules directly through the GuardsPro client mobile app, available for both iOS and Android.',
        image: clientMobileapp,
        link: "https://www.guardspro.com/pdf/client-app.pdf",
    }
]

const MobileApps = () => {
    return (
        <div className='bg-white py-8 xl:py-16 2xl:py-20'>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20'>
                <div className='grid grid-cols-12 gap-8 lg:gap-10'>
                    {appsData.map((app, index) => (
                        <div key={index} className='col-span-12 lg:col-span-6'>
                            <div className="p-5 lg:p-6 rounded-4xl bg-white shadow-[0_15px_20px_0_#00000015]">
                                <Image src={app.image} alt={app.title} className='w-full h-full object-cover mb-6 lg:mb-8' />
                                <p className={`text-[17px] py-4 leading-[24px] 2xl:text-lg text-[#0057C2] tracking-[-0.5px] font-semibold relative pl-5
                                    before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                                    before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]`}>{app.subtitle}</p>
                                <h3 className='text-[28px] leading-[36px] lg:text-[32px] lg:leading-[40px] font-semibold tracking-[-1px] text-[#1A1A1A]'>{app.title}</h3>
                                <p className='text-[18px] lg:text-[20px] leading-[30px] lg:leading-[32px] tracking-[0px] text-[#333333] font-normal mt-3 lg:mt-4 mb-6 lg:mb-8'>{app.description}</p>
                                <div className="w-full lg:w-auto">
                                <a href={app.link} target="_blank" rel="noopener noreferrer" className="block w-full lg:w-auto">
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
                                        hover:text-white hover:bg-[#0C2459]">
                                    Download Guide
                                    </Button>
                                </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto mt-[38px] lg:mt-28 xl:mt-24">
                    <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 items-center px-4 py-6 lg:p-0 gap-4 lg:gap-0 xl:gap-6 rounded-[32px] bg-gradient-to-r from-[#FFF1E9] to-[#F8FFE9]">
                        <div className="col-span-12 lg:col-span-6 text-center lg:text-left mt-2 lg:mt-0">
                            <Image src={adminMobileapp} alt="adminMobileapp" className="w-full max-w-[480px] mx-auto lg:relative lg:-bottom-15"/>
                        </div>
                        <div className="col-span-12 lg:col-span-6 text-center lg:text-left">
                            <Tag title={"Admin Mobile App"} />
                            <h3 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">Empower Your Admins to Manage Security Operations From Anywhere</h3>
                            <p className="text-[18px] xl:text-[20px] leading-[30px] xl:leading-[32px] tracking-[0px] text-[#333333] mt-5 mb-6">Let admins monitor guards, approve reports, manage schedules, and stay connected with teams—all from their mobile devices.</p>
                            <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-start">
                                <Link href={appStoreUrl} target='_blank'>
                                    <div className="relative w-[160px] sm:w-[190px] lg:w-[210px] group">
                                        <Button className="!bg-[#FFFFFF] border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] transition-all duration-300 hover:!bg-[#2944CC] group">
                                            <Image src={AppStoreUpdatedIcon} alt="App Store" className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"/>
                                        </Button>
                                    </div>
                                </Link>

                                <Link href={playStoreUrl} target='_blank'>
                                    <div className="relative w-[160px] sm:w-[190px] lg:w-[210px] group">
                                        <Button className="group !bg-[#FFFFFF] border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] gap-[10px] transition-all duration-300 hover:!bg-[#2944CC]">
                                            <Image src={PlayStoreUpdatedIcon} alt="Play Store" className="block group-hover:hidden"/>
                                            <Image src={PlayStoreUpdatedhoverIcon} alt="Play Store Hover" className="hidden group-hover:block"/>
                                        </Button>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MobileApps
