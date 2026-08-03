"use client"
import React from 'react'
import Heading from '../utils/Heading'
import person1 from '../../assets/images/person-06.svg'
import person2 from '../../assets/images/person-02.svg'
import person3 from '../../assets/images/person-03.svg'
import person4 from '../../assets/images/person-04.svg'
import person5 from '../../assets/images/person-05.svg'
import Image from 'next/image'
import Link from 'next/link'
import MembersStack from '../utils/MembersStack'
import { StarIcon } from '../data/hugeicons'
import defaultBg from '../../assets/images/gwpHeroBg.png'
import AdminmobileBanner from '../../assets/images/Admin-Mobile-App/Admin-Mobile-BannerNew.avif'
import Button from '../utils/Button'

import AppStoreUpdatedIcon from '../../assets/images/Appstore-Updated-Icon.svg'
import PlayStoreUpdatedIcon from '../../assets/images/Playstore-Updated-Icon.svg'
import PlayStoreUpdatedhoverIcon from '../../assets/images/Playstore-Updated-Hover-Icon.svg'


const Hero = ({
    title = 'Boost Operational Control With The Admin Mobile App',
    subtitle = 'Empower your supervisors and managers with the GuardsPro Admin Mobile App and take full control of security operations from anywhere. Monitor guard performance, manage schedules, review reports.',
    background = defaultBg,
    appStoreUrl = 'https://apps.apple.com/in/app/guardspro-admin-app/id6753790000',
    playStoreUrl = 'https://play.google.com/store/apps/details?id=app.guardsproadmin&hl=en',
    members = [person1, person2, person3, person4, person5],
    stats = { usersText: '100k', ratingValue: 4.9, ratingCount: 451 },
}) => {

    return (
        <div className='relative overflow-hidden pt-20 lg:pt-[160px] pb-[90px] mb-2 lg:mb-16 xl:mb-20 2xl:mb-40 after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
    
            {/* Background */}
            <Image src={background} className='absolute inset-0 w-full h-full object-cover object-center z-0' alt='Hero Background' />
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-6 px-4 mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center'>
                <div className='col-span-1 lg:col-span-6 sm:text-center lg:text-left'>
                    <h1 className='mt-4 text-[28px] lg:text-[56px] leading-[36px] lg:leading-[64px] tracking-[-1px] text-[#1A1A1A] font-semibold capitalize'>
                        {title}
                    </h1>
                    <p className='mt-4 lg:mt-6 lg:mb-6 text-left text-[18px] lg:text-[20px] leading-[30px] lg:leading-[32px] text-[#1A1A1A] max-w-[540px]'>
                        {subtitle}
                    </p>
                    <div className='inline-flex flex-nowrap whitespace-nowrap items-center gap-3 sm:gap-4 lg:gap-4 mt-6 sm:mt-4'>
                        
                        <Link href={appStoreUrl} target='_blank'>
                            <div className="relative group">
                                <Button className="!bg-white border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] transition-all duration-300 hover:!bg-[#2944CC]">
                                    <Image src={AppStoreUpdatedIcon} alt="App Store" className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"/>
                                </Button>
                            </div>
                        </Link>

                        <Link href={playStoreUrl} target='_blank'>
                            <div className="relative group">
                                <Button className="!bg-white border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] gap-[10px] transition-all duration-300 hover:!bg-[#2944CC]">
                                    <Image src={PlayStoreUpdatedIcon} alt="Play Store" className="block group-hover:hidden"/>
                                    <Image src={PlayStoreUpdatedhoverIcon} alt="Play Store Hover" className="hidden group-hover:block"/>
                                </Button>
                            </div>
                        </Link>

                    </div>

                    <div className='mt-12 sm:mt-16 lg:mt-[46px] flex flex-row items-center sm:justify-center lg:justify-start gap-4'>
                        <MembersStack members={members} />
                        <div>
                            <p className='text-sm xl:text-base leading-6 text-black font-medium mb-[2px]'>
                                Over <span className='text-lg xl:text-[20px] 2xl:text-[24px] font-bold'>{stats?.usersText}</span> satisfied Users
                            </p>
                            <p className='inline-flex items-center gap-2 text-sm xl:text-base text-black font-bold'>
                                <StarIcon /> {stats?.ratingValue} <span className='font-medium'>from</span> {stats?.ratingCount} reviews
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className='col-span-1 lg:col-span-6'>
                    <Image 
                        src={AdminmobileBanner} 
                        alt='Guard Mobile App Image' 
                        className='w-full max-w-[640px] lg:max-w-none mx-auto lg:mx-0 h-auto relative z-20' 
                    />
                </div>

            </div>
        </div>
    )
}

export default Hero


