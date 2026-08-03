"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import strategiesWithanalytics from '@/assets/images/strategies with analytics.png'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import Link from 'next/link'

const defaultFeaturesData = [
    {
        title: "Analytics",
        eyebrow: 'Enhance security strategies with analytics',
        heading: "Discover Security Strategies With GuardsPro's Analytics",
        description: "With digital visualizations, enhance the efficiency of reports, schedules, and invoices—now with added KPI tracking for post sites—providing rich insights for informed decision-making with Analytics.",
        image: strategiesWithanalytics,
    },
    {
        title: "Reporting",
        eyebrow: 'Elevate reporting efficiency',
        heading: "Discover Security Strategies With GuardsPro's Analytics",
        description: "With digital visualizations, enhance the efficiency of reports, schedules, and invoices—now with added KPI tracking for post sites—providing rich insights for informed decision-making with Analytics.",
        image: strategiesWithanalytics,
    },
    {
        title: "GPS Tracker",
        eyebrow: 'Track and verify guard presence',
        heading: "Discover Security Strategies With GuardsPro's Analytics",
        description: "With digital visualizations, enhance the efficiency of reports, schedules, and invoices—now with added KPI tracking for post sites—providing rich insights for informed decision-making with Analytics.",
        image: strategiesWithanalytics,
    },
];

export default function CoreFeatures({
    eyebrow = 'Core Features',
    heading = 'Analyze Data, Assess Risks And Adopt\n Strategies To Stay Ahead Of Potential Threats',
    featuresData = defaultFeaturesData,
}) {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className='relative pb-10 lg:pb-0'>
            {/* <div className='w-full absolute top-0 h-[330px] bg-[#f8fbff] rounded-[950px/165px] hidden xl:block'></div> */}
            <div className="text-[18px] lg:text-[20px] text-[#333333] font-normal py-[32px] lg:py-[80px] bg-[#F9FBFF]">
                <div className=' w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-6 px-4 mx-auto relative'>
                    <p className="text-[17px] leading-[24px] tracking-[-0.5px] text-center font-semibold text-[#0057C2] mb-2 capitalize">
                        <span className="px-4 relative before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-2 after:h-2 after:rounded-[2.96px] after:bg-[#1F95FF] capitalize">
                            {eyebrow}
                        </span>   
                    </p>
                    <h2 className={`mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center`}>{heading}</h2>
                    <div className="mt-8 xl:mt-10 2xl:mt-12">
                        <TabGroup className="text-center">
                            <TabList className="mx-auto border border-[#DAE8FF] rounded-[50px] p-2 inline-flex items-center gap-2 bg-[#EDF4FF] overflow-x-auto whitespace-nowrap">
                                {featuresData.map((item, index) => (
                                <Tab onClick={() => setActiveTab(index)} key={index} className={`border-0 outline-0 p-2 sm:px-6 sm:py-4 rounded-[50px] transition-all duration-200 cursor-pointer
                                    ${
                                    activeTab === index
                                        ? "bg-[#2944CC]"
                                        : "bg-transparent hover:bg-[#D6E6FF]"
                                    }`}>
                                    <p className={`${
                                        activeTab === index ? "text-white" : "text-[#1A1A1A]"
                                        } text-base font-semibold tracking-[-0.5px]`}>
                                        {item.title}
                                    </p>
                                </Tab>
                                ))}
                            </TabList>

                            <TabPanels className="mt-8 md:mt-10 lg:mt-12 text-start">
                                {featuresData.map((item, index) => (
                                <TabPanel key={index} className="grid grid-cols-1 lg:grid-cols-10 gap-10 xl:gap-20 items-center">
                                    <div className="col-span-1 lg:col-span-5 lg:text-left">
                                    <h5 className="text-[17px] leading-[24px] text-brand tracking-[-0.5px] font-semibold relative pl-5 capitalize
                                        before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                                        before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]">
                                        {item.eyebrow || "Core Capability"}
                                    </h5>

                                    <h2 className={`mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize`}>{item.heading}</h2>
                                    <p className="text-sm xl:text-base 2xl:text-lg text-[#333333] font-normal mt-4 xl:mt-6">
                                        {item.description}
                                    </p>

                                    <div className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:items-center justify-center lg:justify-start">
                                        <Link href={item.link} className="w-full sm:w-auto">
                                            <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                                <span className="w-full text-left">
                                                    View Platform Overview
                                                </span>
                                            </Button>
                                        </Link>
                                    </div>
                                    </div>

                                    <div className="col-span-1 lg:col-span-5 flex justify-center lg:justify-end">
                                        <Image src={item.image} alt={item.title} className="w-full h-auto max-w-[760px] rounded-2xl"/>
                                    </div>
                                </TabPanel>
                                ))}
                            </TabPanels>
                        </TabGroup>
                    </div>
                </div>
            </div>
        </div>
    )
}


