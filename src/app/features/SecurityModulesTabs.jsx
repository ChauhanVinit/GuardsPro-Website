"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Heading from '../utils/Heading'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import { ArrowDown } from '@/app/data/hugeicons'

import IncidentReportsIcon from '../../assets/images/Incident Reports.svg'
import StandardReportsIcon from '../../assets/images/Shift Exchange.svg'
import GeneralReportsIcon from '../../assets/images/General Reports.svg'
import Visits from '../../assets/images/Visits-02.svg'
import Vehicles from '../../assets/images/Vehicles-02.svg'
import Visitors from '../../assets/images/Visitors-02.svg'

const SecurityModulesTabs = ({ title, tabs = [] }) => {
  const [activeTab, setActiveTab] = useState(0)
  const [openIndex, setOpenIndex] = useState(0)
  const toggleDesc = (index) => setOpenIndex(openIndex === index ? null : index)
  const defaultTabs = [
    {
      title: 'Visitor Manager',
      videoPath: '/videos/visitors-manager.webm',
      perks: [
        { icon: Visitors, title: 'Visitors', desc: "Record and manage visitor profiles with quick check-ins, repeat visitor tracking, and emergency evacuation lists." },
        { icon: Vehicles, title: 'Vehicles', desc: 'Equip back office users with the ability to efficiently record comprehensive vehicle information and gain access to this comprehensive data whenever required.' },
        { icon: Visits, title: 'Visit', desc: 'Monitor visitor activity with GuardsPro’s Visitor Manager by capturing entry and exit times, assigned guards, vehicle information, and the post site visited.' }
      ]
    },
    {
      title: 'Vehicle Patrol',
      videoPath: '/videos/vehicle-patrol.webm',
      perks: [
        { icon: IncidentReportsIcon, title: 'Vehicles', desc: 'Add and modify vehicle details, categorize them and monitor their real-time status online with GuardsPro’s security vehicle patrol integration. Dive into specifics, from build year, make to license plate number.' },
        { icon: StandardReportsIcon, title: 'Routes', desc: 'Plan vehicle patrol routes by setting schedules, post sites, and patrol durations. Structured patrols help maintain reliable coverage and improve operational efficiency.' }
      ]
    },
    {
      title: 'Parking Manager',
      videoPath: '/videos/parking-manager.webm',
      perks: [
        { icon: IncidentReportsIcon, title: 'Parking Areas', desc: 'Optimize parking procedures to maximize space utilization. Assign specific lots to visitors and vehicles, increasing availability and accessibility with GuardsPro’s online parking management system.' },
        { icon: StandardReportsIcon, title: 'Contact & Vehicle Profiles', desc: 'Create detailed profiles for contacts and vehicles, assign them parking areas & lots, and allow the back-office team to access this data in case of threats or unauthorized access.' },
        { icon: GeneralReportsIcon, title: 'Incident Reporting', desc: 'Create custom incident types for your guards to share detailed reports covering parking violations, collisions, and vehicle towing incidents, etc. within the parking area vicinity and foster accountability among security guards.' }
      ]
    }
  ]
  const effectiveTabs = tabs && tabs.length ? tabs : defaultTabs

  return (
    <div className='relative overflow-hidden '>
      <div className='w-full py-16 md:py-20 lg:py-[120px] bg-[#F1F4FB] px-4 sm:px-6 md:px-8'>
        <Heading title={title} className={'!mt-0 !text-dark text-center max-w-[800px] mx-auto'} />
        <TabGroup className='my-16'>
          <TabList className='max-w-fit mx-auto border border-[#DAE8FF] rounded-[50px] md:p-[9px] p-1.5 flex items-center sm:gap-1 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] bg-white overflow-x-auto'>
            {effectiveTabs.map((item, index) => (
              <Tab onClick={() => setActiveTab(index)} key={index} className={`border-0 outline-0 md:px-6 px-3 md:py-4 py-2 rounded-[50px] cursor-pointer ${activeTab === index ? 'bg-[#E9EFFB] text-brand' : 'bg-transparent text-dark'}`}>
                <p className={`text-inherit text-xs md:text-base !leading-[22px] jakarta-sans font-bold tracking-[-0.5px]`}>
                  {item.title}
                </p>
              </Tab>
            ))}
          </TabList>
          <TabPanels className='mt-10 md:mt-[60px]'>
            {effectiveTabs.map((item, index) => (
              <TabPanel key={index}>
                <div className='mt-10 md:mt-16 lg:mt-20 w-full max-w-[1202px] mx-auto grid grid-cols-1 lg:grid-cols-11 gap-8 lg:gap-7'>
                  <div className='lg:col-span-6'>
                    {item.videoPath && (
                      <video key={activeTab} loop preload='auto' autoPlay muted playsInline className='w-full h-auto rounded-2xl'>
                        <source src={item.videoPath} type='video/mp4' />
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                  <div className={`lg:col-span-5`}>
                    {item.perks?.map((perk, perkIndex) => (
                      <div key={perkIndex} onClick={() => toggleDesc(perkIndex)} className={`bg-white md:p-5 p-4 rounded-2xl md:rounded-3xl ${perkIndex === (item.perks?.length || 0) - 1 ? 'mb-0' : 'md:mb-4 mb-2'} ${openIndex === perkIndex ? 'shadow-[0_5px_12px_0_rgba(0,0,0,0.07)]' : ''}`}>
                        <div className='flex items-center gap-4 cursor-pointer'>
                          <Image src={perk.icon} alt={perk.title} className='md:w-12 w-8 md:h-12 h-8' />
                          <h3 className='mr-auto jakarta-sans md:text-xl text-base !leading-[30px] font-bold text-dark'>
                            {perk.title}
                          </h3>
                          <span className={`transition-all duration-200 overflow-hidden cubic-bezier(0.4, 0, 0.68, 0.06) ${openIndex === perkIndex ? 'rotate-180' : ''}`}>
                            <ArrowDown size='16px' color='#666666' />
                          </span>
                        </div>
                        <div className={`transition-all duration-300 overflow-hidden ease-[cubic-bezier(0.4,0,0.68,0.06)] ${openIndex === perkIndex ? 'max-h-[500px] opacity-100 md:pt-4 pt-0' : 'max-h-0 opacity-0 pt-0'}`}>
                          <p className='mt-3 text-[#666666] text-base font-normal'>{perk.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabPanel>
            ))}
          </TabPanels>
        </TabGroup>
      </div>
    </div>
  )
}

export default SecurityModulesTabs


