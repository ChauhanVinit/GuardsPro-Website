"use client"
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import Heading from '../utils/Heading'
import { ArrowRight } from '@/app/data/hugeicons'
import Button from '@/app/utils/Button'
import Report from '@/assets/images/Product-Info/Product-Info-Report.avif'
import Messenger from '@/assets/images/Product-Info/guardspro-secure-messenger.avif'
import GPSTracker from '@/assets/images/Product-Info/guard-allocations.avif'
import VehiclePatrol from '@/assets/images/Product-Info/guardspros-security-vehicle-patrol.avif'
import Payroll from '@/assets/images/Product-Info/leading-payroll-software.avif'
import Dispatch from '@/assets/images/Product-Info/assignment-of-dispatch-duties.avif'
import Scheduling from '@/assets/images/Product-Info/guardspro-simplifies-scheduling.avif'


const featuresData = [
    {
        title: "Reporting",
        image: Report,
        desc: "Generate, review, and share customized real-time reports for all operations — from daily activity logs to site tours, incident reports, and dispatch summaries. Get critical insights into guard performance, task completion, and post site activity to make informed, data-driven decisions.",
        link: "https://www.guardspro.com/pdf/reporting.pdf",
    },
    {
        title: "Messenger",
        image: Messenger,
        desc: "GuardsPro Messenger is a secure, real-time communication hub designed for seamless collaboration across your security teams. Empower guards and back-office users to exchange information instantly, share multimedia attachments for clearer context, and maintain confidentiality with controlled chat access. Keep every conversation focused, professional, and perfectly aligned with operational needs.",
        link: "https://www.guardspro.com/pdf/messenger.pdf",
    },
    {
        title: "GPS Tracker",
        image: GPSTracker,
        desc: "GuardsPro GPS Tracker gives admins complete visibility into guard locations and patrol activity. Monitor movements in real time, verify on-site coverage, and improve overall transparency and accountability. With geofencing, set virtual boundaries around post sites, receive instant alerts when guards enter or exit designated zones, and detect unauthorized access before it becomes a risk.",
        link: "https://www.guardspro.com/pdf/live-tracker.pdf",
    },
    {
        title: "Vehicle Patrol",
        image: VehiclePatrol,
        desc: "Boost patrol efficiency with GuardsPro’s Vehicle Patrol module. Maintain accurate vehicle profiles — including make, model, license plate, and status — and schedule patrols using predefined routes and durations. Ensure frequent hits in high-risk zones, enhance situational awareness, and enable guards to respond faster during emergencies to prevent incidents from escalating.",
        link: "https://www.guardspro.com/pdf/vehicle-patrol.pdf",
    },
    {
        title: "Payroll",
        image: Payroll,
        desc: "GuardsPro Payroll turns complex payroll tasks into a streamlined, accurate process. Generate and export detailed payroll reports to QuickBooks, Gusto, ADP Workforce, Paychex, and more — helping you reduce errors and administrative workload. Access securely stored historical payroll data anytime, and customize overtime rules for a seamless, compliant payroll experience.",
        link: "https://www.guardspro.com/pdf/payroll.pdf",
    },
    {
        title: "Dispatcher",
        image: Dispatch,
        desc: "GuardsPro's security reporting software offers unparalleled visibility into on-site performance, enabling effortless generation of customized reports and access to various report types. From daily activities to site tours, task reports, dispatch call logs, and passdown logs, GuardsPro offers a detailed view of security operations. Critical data, including site activities and incident details, is easily accessible, expediting informed decision-making processes.",
        link: "https://www.guardspro.com/pdf/dispatcher.pdf",
    },
    {
        title: "Scheduler",
        image: Scheduling,
        desc: "The GuardsPro Scheduler simplifies shift planning and team coordination with an intuitive, easy-to-navigate interface. Create standard or open shifts using templates up to eight weeks in advance, track attendance, approve time-off requests, and allow guards to swap shifts smoothly. Reduce scheduling conflicts and keep your workforce organized and informed.",
        link: "https://www.guardspro.com/pdf/scheduler.pdf",
    },
];

const FeatureTabs = () => {
    const [activeTab, setActiveTab] = useState(0);
    const listContainerRef = useRef(null);
    const tabRefs = useRef([]);

    useEffect(() => {
        const container = listContainerRef.current;
        if (!container) return;
        const activeEl = container.querySelector(`[data-index="${activeTab}"]`);
        if (!activeEl) return;
        const containerRect = container.getBoundingClientRect();
        const elRect = activeEl.getBoundingClientRect();
        const offsetLeft = elRect.left - containerRect.left;
        const scrollDelta = offsetLeft - (containerRect.width / 2 - elRect.width / 2);
        container.scrollTo({ left: container.scrollLeft + scrollDelta, behavior: "smooth" });
    }, [activeTab]);

    return (
        <div className="w-full py-[32px] lg:py-[80px] bg-[#F9FBFF]">
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
                <h2 className="text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold text-center mt-0">Comprehensive System Built for End-to-End Security Management</h2>
                <p className="mt-2 font-normal text-[18px] leading-[30px] lg:text-[20px] lg:leading-[32px] tracking-[0px] text-[#666666] text-center lg:max-w-[750px] lg:mx-auto">Fortify site security with GuardsPro’s user-friendly, feature-rich ecosystem designed to simplify daily operations and strengthen team collaboration.</p>
                <div className="mt-10 lg:mt-[60px]">
                    <TabGroup className="text-center" selectedIndex={activeTab} onChange={setActiveTab}>
                        <div className="text-center">
                            <TabList ref={listContainerRef} className="mx-auto border border-[#DAE8FF] rounded-[50px] p-1.5 sm:p-2 inline-flex items-center gap-1.5 sm:gap-2 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] bg-[#EDF4FF] lg:w-auto w-full max-w-[calc(100vw-2rem)] sm:max-w-full overflow-x-auto scrollbar-invisible flex-nowrap sm:flex-wrap whitespace-nowrap snap-x snap-mandatory scroll-smooth touch-pan-x overscroll-x-contain justify-start sm:justify-center">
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
                        </div>

                        <TabPanels className="mt-10 2xl:mt-14 xl:px-10 2xl:px-[49px] px-0">
                            {featuresData.map((item, index) => (
                                <TabPanel key={index} className="grid grid-cols-12 items-center gap-8 lg:gap-10 xl:gap-16 2xl:gap-20">
                                    <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
                                        <Image src={item.image} alt={item.title} className="w-full h-auto rounded-2xl" />
                                    </div>
                                    <div className="col-span-12 lg:col-span-6 order-1 lg:order-2 text-left">
                                        <h3 className="figtree text-[28px] leading-[36px] lg:text-[32px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold mb-4 xl:mb-6">{item.title}</h3>
                                        <p className="text-[18px] leading-[30px] lg:text-[20px] lg:leading-[32px] tracking-[0px] text-[#333333] font-normal">{item.desc}</p>
                                        <div className="mt-8">
                                            <a href={item.link} target="_blank" rel="noopener noreferrer" className="block">
                                                <Button variant="outline" icon={ArrowRight} iconColor={"#667085"} iconPosition="right" iconSize="16px" className="w-full sm:w-auto flex items-center justify-between sm:justify-center !rounded-[100px] !py-[14px] !min-w-[180px] !jakarta-sans text-[17px] leading-[20px] tracking-[0px] text-[#1D2939] font-semibold hover:text-white hover:bg-[#0C2459]">
                                                    Download Guide
                                                </Button>
                                            </a>
                                        </div>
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

export default FeatureTabs
