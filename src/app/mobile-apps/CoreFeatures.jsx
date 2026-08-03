"use client"
import React, { useEffect, useRef, useState } from 'react'
import Heading from '@/app/utils/Heading'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";

export default function CoreFeatures({
    heading = 'An Intuitive Solution To All Your Guard’s Needs!',
    featuresData = [],
}) {
    const [activeTab, setActiveTab] = useState(0);
    const tabListRef = useRef(null);
    const tabRefs = useRef([]);
    const getMimeType = (src) => {
        if (!src) return '';
        if (src.endsWith('.mp4')) return 'video/mp4';
        if (src.endsWith('.webm')) return 'video/webm';
        if (src.endsWith('.mov')) return 'video/quicktime';
        return '';
    };

    useEffect(() => {
        const container = tabListRef.current;
        const activeEl = tabRefs.current[activeTab];
        if (!container || !activeEl) return;

        const style = getComputedStyle(container);
        const paddingLeft = parseFloat(style.paddingLeft) || 0;
        const paddingRight = parseFloat(style.paddingRight) || 0;

        const target = activeEl.offsetLeft - paddingLeft - (container.clientWidth - activeEl.offsetWidth) / 2;
        const maxScroll = container.scrollWidth - container.clientWidth;
        const clamped = Math.max(0, Math.min(target, maxScroll));
        container.scrollTo({ left: clamped, behavior: 'smooth' });
    }, [activeTab]);

    if (!featuresData || featuresData.length === 0) {
        return null;
    }

    if (featuresData.length === 1) {
        const item = featuresData[0];
        return (
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto bg-[#FAFAFC] py-8 sm:py-16 lg:py-20 rounded-4xl'>
                <div className='w-fit mx-auto relative'>
                    <h2 className="mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">{heading}</h2>
                    <div className="mt-8 sm:mt-10">
                        <div className="grid grid-cols-12 gap-6 sm:gap-10 items-center">
                            <div className="col-span-12">
                                <video loop muted autoPlay playsInline preload="auto" className="w-full h-auto rounded-[12px]">
                                    {item.webm && <source src={item.webm} type="video/webm" />}
                                    {item.mov && <source src={item.mov} type="video/quicktime" />}
                                    {item.videoSrc && <source src={item.videoSrc} type={getMimeType(item.videoSrc)} />}

                                    Your browser does not support the video tag.
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='w-full px-4 xs:px-0 max-w-[1240px] mx-auto bg-[#FAFAFC] py-8 lg:py-20 rounded-4xl'>
            <div className='w-fit max-w-[1240px] mx-auto relative'>
                <h2 className="mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">{heading}</h2>
                <div className="mt-8 sm:mt-10">
                    <TabGroup className="text-center" selectedIndex={activeTab} onChange={setActiveTab}>
                        <TabList className="mx-auto border border-[#DAE8FF] rounded-[50px] p-1.5 sm:p-2 inline-flex items-center gap-1.5 sm:gap-2 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] bg-[#EDF4FF] lg:w-auto w-full max-w-[calc(100vw-2rem)] sm:max-w-full overflow-x-auto scrollbar-invisible flex-nowrap sm:flex-wrap whitespace-nowrap snap-x snap-mandatory scroll-smooth touch-pan-x overscroll-x-contain justify-start sm:justify-center"
                            style={{ maxWidth: 'calc(100dvw - 2rem)', scrollPaddingLeft: '6px', scrollPaddingRight: '6px' }}
                            ref={tabListRef}>
                            {featuresData.map((item, index) => (
                                <Tab key={index} ref={(el) => (tabRefs.current[index] = el)} className={`shrink-0 snap-center first:scroll-ml-[6px] last:scroll-mr-[6px] sm:first:scroll-ml-[8px] sm:last:scroll-mr-[8px] border-0 outline-0 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-[50px] transition-colors duration-200  
                                        ${activeTab === index
                                        ? "bg-[#2944CC]"
                                        : "bg-transparent hover:bg-[#D6E6FF]"
                                        }`}>
                                    <p className={`${activeTab === index ? "text-white" : "text-[#333333]" } text-sm sm:text-base font-semibold whitespace-nowrap tracking-[-0.5px]`}>
                                        {item.title}
                                    </p>
                                </Tab>
                            ))}
                        </TabList>
                        <TabPanels className="mt-8 sm:mt-10 lg:mt-[56px] text-start">
                            {featuresData.map((item, index) => (
                                <TabPanel key={index} className="grid grid-cols-12 gap-6 sm:gap-10 items-center">
                                    <div className="col-span-12">
                                        <video loop muted autoPlay playsInline preload="auto" className="w-full h-auto rounded-[12px]">
                                            {item.webm && <source src={item.webm} type="video/webm" />}
                                            {item.mov && <source src={item.mov} type="video/quicktime" />}
                                            {item.videoSrc && <source src={item.videoSrc} type={getMimeType(item.videoSrc)} />}

                                            Your browser does not support the video tag.
                                        </video>
                                    </div>
                                </TabPanel>
                            ))}
                        </TabPanels>
                    </TabGroup>
                </div>
            </div>
        </div>
    )
}


