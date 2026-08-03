"use client"
import React, { useState } from 'react'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'

const MessengerTabs = ({ title, tabs = [] }) => {
  const [activeTab, setActiveTab] = useState(0)
  const defaultTabs = [
    { title: 'Messenger', videoPath: '/videos/messenger-feature.webm' },
    { title: 'Dispatcher', videoPath: '/videos/dispatcher-feature.webm' }
  ]
  const effectiveTabs = tabs && tabs.length ? tabs : defaultTabs

  return (
    <div className='w-full py-16 md:py-20 bg-white'>
      <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
        <h2 className='text-[28px] sm:text-[34px] md:text-[40px] !leading-12 tracking-[-1px] font-semibold text-dark mt-3 text-center'>{title}</h2>
        <div className='mt-8'>
          <TabGroup>
            <TabList className='max-w-fit mx-auto border border-[#DAE8FF] rounded-[50px] md:p-[9px] p-1.5 flex items-center gap-1 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] bg-white overflow-x-auto'>
              {effectiveTabs.map((item, index) => (
                <Tab onClick={() => setActiveTab(index)} key={index} className={`border-0 outline-0 md:px-6 px-4 md:py-4 py-3 rounded-[50px] cursor-pointer ${activeTab === index ? 'bg-[#E9EFFB]' : 'bg-transparent'}`}>
                  <p className='text-dark text-sm md:text-base !leading-[22px] jakarta-sans font-bold tracking-[-0.5px]'>
                    {item.title}
                  </p>
                </Tab>
              ))}
            </TabList>
            <TabPanels className='mt-10 md:mt-[60px]'>
              {effectiveTabs.map((item, index) => (
                <TabPanel key={index} className='max-w-[842px] mx-auto'>
                  <video loop preload='auto' autoPlay muted playsInline className='w-full h-auto rounded-2xl aspect-video'>
                    <source src={item.videoPath} type='video/webm' />
                    Your browser does not support the video tag.
                  </video>
                </TabPanel>
              ))}
            </TabPanels>
          </TabGroup>
        </div>
      </div>
    </div>
  )
}

export default MessengerTabs


