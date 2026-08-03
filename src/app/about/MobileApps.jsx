"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import guardsMobileapp from '@/assets/images/About-Us/appMedia1.avif'
import clientMobileapp from '@/assets/images/About-Us/appMedia2.avif'
import AppStoreUpdatedIcon from '../../assets/images/Appstore-Updated-Icon.svg'
import PlayStoreUpdatedIcon from '../../assets/images/Playstore-Updated-Icon.svg'
import PlayStoreUpdatedhoverIcon from '../../assets/images/Playstore-Updated-Hover-Icon.svg'
import Button from '../utils/Button'
import Tag from "@/app/utils/Tag";
import adminMobileapp from "@/assets/images/About-Us/Home-Admin-Mobile-App.avif";

const appStoreUrl = 'https://apps.apple.com/us/app/guardspro-security-guard-app/id1238303335?ls=1'
const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.guardso_new&pli=1'

const appsData = [
    {
        subtitle: 'Guard Mobile App',
        title: 'Optimize On-Site Guard Efficiency Anytime, Anywhere',
        description: "Take full control of security operations with GuardsPro’s mobile app for guards on iOS and Android. Enable guards to submit reports, clock in/out, access assignments, and stay connected — even in the field — ensuring real-time visibility and faster response to incidents.",
        image: guardsMobileapp,
        playstorlink: 'https://play.google.com/store/apps/details?id=com.guardso_new&hl=en-US&pli=1',
        appstorelink: 'https://apps.apple.com/to/app/guardspro-security-guard-app/id1238303335',
    },
    {
        subtitle: 'Client Mobile App',
        title: 'Real-Time Updates and Communication at Clients Fingertips',
        description: 'Build stronger client trust with real-time insights into their site’s safety. Clients can view reports, monitor patrols, track incidents, and access schedules directly through the GuardsPro client mobile app, available for both iOS and Android.',
        image: clientMobileapp,
        playstorlink: 'https://play.google.com/store/apps/details?id=app.guardsproclient&hl=en-AU',
        appstorelink: 'https://apps.apple.com/iq/app/guardspro-client-app/id1615515489',
    }
]

const MobileApps = () => {
    
    return (
        <div className='bg-white py-10 xl:py-20  2xl:py-28'>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20'>
                <div className='grid grid-cols-12 gap-6 lg:gap-7'>
                    {appsData.map((app, index) => (
                        <div key={index} className='col-span-12 lg:col-span-6'>
                            <div className="p-5 lg:p-6 rounded-4xl bg-white shadow-[0_15px_20px_0_#00000015]">
                                <Image src={app.image} alt={app.title} className='w-full h-full object-cover mb-6 lg:mb-8' />
                                <p className="text-[17px] tracking-[0px] font-semibold text-[#2944CC] mb-2">
                                    <span className="relative px-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                                        {app.subtitle}
                                    </span>
                                </p>
                                <h3 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">{app.title}</h3>
                                <p className='text-[18px] xl:text-[20px] leading-[30px] xl:leading-[32px] tracking-[0px] text-[#666666] font-normal mt-3 lg:mt-4 mb-6 lg:mb-8'>{app.description}</p>
                                <div className='inline-flex items-center gap-3 lg:gap-4'>
                                    <Link href={app.appstorelink} target='_blank'>
                                        <div className="relative w-[160px] sm:w-[190px] lg:w-[210px] group">
                                            <Button className="!bg-[#FFFFFF] border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] transition-all duration-300 hover:!bg-[#2944CC] group">
                                                <Image src={AppStoreUpdatedIcon} alt="App Store" className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"/>
                                            </Button>
                                        </div>
                                    </Link>
                                    <Link href={app.playstorlink} target='_blank'>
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
                                {/* App Store */}
                                <Link href={appStoreUrl} target='_blank'>
                                    <div className="relative w-[160px] sm:w-[190px] lg:w-[210px] group">
                                        <Button className="!bg-[#FFFFFF] border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] transition-all duration-300 hover:!bg-[#2944CC] group">
                                            <Image src={AppStoreUpdatedIcon} alt="App Store" className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"/>
                                        </Button>
                                    </div>
                                </Link>

                                {/* Play Store */}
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
