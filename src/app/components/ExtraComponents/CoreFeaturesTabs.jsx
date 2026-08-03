"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import StandardReports from '@/assets/images/Standard-Reports.svg'
import IncidentReports from '@/assets/images/Incident-Reports.svg'
import GeneralReports from '@/assets/images/General-Reports.svg'
import generalReportsimg from '@/assets/images/General-Reports-Image.png'
import bgImg from '@/assets/images/Overview-bg-image.svg'

const CoreFeaturesTabs = () => {
  const tabsData = [
    {
      icon: StandardReports,
      title: 'General Reports',
      image: generalReportsimg,
    },
    {
      icon: IncidentReports,
      title: 'Incident Reports',
      image: generalReportsimg,
    },
    {
      icon: GeneralReports,
      title: 'Standard Reports',
      image: generalReportsimg,
    },
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className='w-full overflow-hidden '>
      <div className='bg-[#f6fcff] relative px-4 xs:px-0 pt-10 lg:pt-[60px] xl:pt-[104px]'>
        <Image src={bgImg} alt='' className='w-full absolute translate-y-[28%] left-0  top-0' />
        <div className='w-full xs:container xl:max-w-[1240px] mx-auto lg:p-10 relative '>
          <Heading title={'Core Features of GuardsPro’s Security Reporting Module'} className={'!text-center !text-dark !mt-0'} />

          <div className="mt-8 lg:mt-10 xl:mt-[60px]">
            <TabGroup className="">
              <TabList className="px-4 grid grid-cols-12 bg-white rounded-[30px] max-w-[793px] mx-auto shadow-[0_2px_4px_0_rgba(0,0,0,0.08)]">
                {tabsData.map((item, index) => (
                  <Tab onClick={() => setActiveTab(index)} key={index} className={`relative col-span-12 md:col-span-4 px-8 py-3.5 flex items-center justify-center gap-2 border-0 outline-0 before:absolute before:bottom-0 before:left-1/2 before:-translate-x-1/2 cursor-pointer before:h-[2px] before:bg-brand ${activeTab === index ? "before:w-[150px]" : "before:w-0"}`}>
                    <Image src={item.icon} alt={`${item.title} Icon`} className="w-6 h-6" />
                    <p className={`${activeTab === index ? "text-brand" : "text-[#333333]"} text-xl font-semibold tracking-[-0.5px]`}>
                      {item.title}
                    </p>

                  </Tab>
                ))}
              </TabList>
              <TabPanels className="mt-8 lg:mt-10 lg:px-[58px] lg:py-8 ">
                {tabsData.map((item, index) => (
                  <TabPanel key={index}>
                    <Image src={item.image} alt='General Reports Dashboard' className='object-cover' />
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

export default CoreFeaturesTabs


