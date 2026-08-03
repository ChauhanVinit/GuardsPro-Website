"use client"
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import Heading from '../utils/Heading'
import { ArrowRight } from '@/app/data/hugeicons'
import Button from '@/app/utils/Button'
import vmMedia from '@/assets/images/Product-Info/vmMedia.avif'
import invoicerMedia from '@/assets/images/Product-Info/generate-estimates.avif'
import tcMedia from '@/assets/images/Product-Info/guardspros-time-clock.avif'
import analyticsMedia from '@/assets/images/Product-Info/elevate-security-management.avif'
import pmMedia from '@/assets/images/Product-Info/real-time-parking-manager.avif'
import AssetManagement from '@/assets/images/Product-Info/Asset-Management-PI.avif'
import BranchManager from '@/assets/images/Product-Info/Branch-Manager-PI.avif'
import DocSign from '@/assets/images/Product-Info/DocSign-PI.avif'

const operationsData = [
    {
        title: "Visitor Manager",
        image: vmMedia,
        desc: "GuardsPro Visitor Manager streamlines access control with fast, accurate check-in/out management for visitors and vehicles. Build detailed digital profiles, reduce manual entry time, and maintain complete visibility over everyone entering your post sites. In emergencies, use visitor logs for swift, safe evacuations and stronger overall site security.",
        link: "https://www.guardspro.com/pdf/visitor-manager.pdf",
    },
    {
        title: "Invoicer",
        image: invoicerMedia,
        desc: "GuardsPro Invoicer makes billing simple and accurate. Generate estimates, convert them into invoices, and email them to clients instantly for faster payments. Automate invoices directly from timesheets, receive real-time payment updates, and manage all billing activity directly inside the Back-Office Dashboard for a faster, more efficient workflow.",
        link: "https://www.guardspro.com/pdf/invoicer.pdf",
    },
    {
        title: "Time Clock",
        image: tcMedia,
        desc: "GuardsPro Time Clock automates guard attendance with precise clock-in/out tracking, eliminating manual timesheets, buddy punching, and log manipulation. View detailed time cards showing shifts, breaks, and overtime, while customized break settings improve guard productivity. Maintain accurate records for payroll and accountability with zero effort.",
        link: "https://www.guardspro.com/pdf/time-clock.pdf",
    },
    {
        title: "Analytics",
        image: analyticsMedia,
        desc: "GuardsPro Analytics delivers clear, visual insights to support smarter, data-driven decision-making. Analyze incident patterns, identify high-risk areas, and strengthen preventive measures. Review scheduling performance to optimize workforce deployment and improve shift efficiency. With powerful data visualization, you can enhance protocols and elevate overall security operations.",
        link: "https://www.guardspro.com/pdf/analytics.pdf",
    },
    {
        title: "Parking Manager",
        image: pmMedia,
        desc: "GuardsPro Parking Manager modernizes parking supervision with easy creation of custom parking areas and vehicle zones. Reduce conflicts, increase space availability, and streamline vehicle access for clients and visitors. Monitor parked vehicles, track violations in real time, and take quick action to ensure smooth, uninterrupted parking operations.",
        link: "https://www.guardspro.com/pdf/parking-manager.pdf",
    },
    {
        title: "Asset Management",
        image: AssetManagement,
        desc: "GuardsPro Asset Management helps security companies track, assign, and manage equipment, inventory, and assets with real-time visibility. Improve accountability, reduce losses, and keep every site properly equipped from one centralized platform.",
        link: "#",
    },
    {
        title: "Branch Manager",
        image: BranchManager,
        desc: "GuardsPro Branch Manager helps security companies oversee multiple branches, teams, and operations from one centralized platform. Gain real-time visibility into branch activity, improve coordination, and maintain consistent operations across every location.",
        link: "#",
    },
    {
        title: "DocuSign",
        image: DocSign,
        desc: "GuardsPro DocuSign helps security companies send, sign, and manage contracts, agreements, and operational documents digitally from one centralized platform. Streamline approvals, reduce paperwork, and maintain secure access to signed records.",
        link: "#",
    },
];

const OperationsTabs = () => {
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
        <div className='w-full py-8 xl:py-16 2xl:py-20'>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
                <div className="max-w-[760px] mx-auto">
                    <h2 className="text-[28px] leading-[36px] lg:text-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold text-center mt-0">Achieve Excellence In Every Aspect Of Your Security Operations With GuardsPro</h2>
                </div>
                <div className="mt-[60px]">
                    <TabGroup selectedIndex={activeTab} onChange={setActiveTab}>
                        <div className="text-center">
                            <TabList ref={listContainerRef} className="max-w-full overflow-x-auto scrollbar-invisible inline-flex border border-[#DAE8FF] rounded-[50px] p-[6px] lg:p-[9px] items-center gap-1 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] bg-[#EDF4FF]">
                                {operationsData.map((item, index) => (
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

                        <TabPanels className="mt-10 lg:mt-14 md:px-[49px] px-0">
                            {operationsData.map((item, index) => (
                                <TabPanel key={index} className="grid grid-cols-12 items-center gap-4 lg:gap-4 xl:gap-4 2xl:gap-6">
                                    <div className="col-span-12 lg:col-span-6 order-1 lg:order-2">
                                        <Image src={item.image} alt={item.title} className="w-full h-auto rounded-2xl" />
                                    </div>
                                    <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
                                        <h3 className="figtree text-[28px] leading-[36px] lg:text-[32px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold mb-4 xl:mb-6">{item.title}</h3>
                                        <p className="text-[18px] leading-[30px] lg:text-[20px] lg:leading-[32px] tracking-[0px] text-[#333333] font-normal">{item.desc}</p>
                                        <div className="mt-8">
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block"
                                            >
                                                <Button
                                                variant="outline"
                                                icon={ArrowRight}
                                                iconColor={'#667085'}
                                                iconPosition="right"
                                                iconSize="16px"
                                                className="
                                                    w-full sm:w-auto
                                                    flex items-center justify-between sm:justify-center
                                                    !rounded-[100px] !py-[14px] !min-w-[180px]
                                                    !jakarta-sans text-[17px] leading-[20px] tracking-[0px]
                                                    text-[#1D2939] font-semibold
                                                    hover:text-white hover:bg-[#0C2459]
                                                "
                                                >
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

export default OperationsTabs
