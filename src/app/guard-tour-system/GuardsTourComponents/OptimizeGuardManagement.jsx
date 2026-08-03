"use client"
import React from 'react'
import OverviewA from '@/assets/images/Overview-01.png'
import OverviewB from '@/assets/images/Overview-02.png'
import OverviewC from '@/assets/images/Overview-03.png'
import check from '@/assets/images/check.svg'
import Image from 'next/image'
const OptimizeGuardManagement = ({
    mediaContentData = [
        {
            id: 1,
            title: "Strengthen Security Team Coordination With Secure Communication Tools",
            description: "Keep all security teams connected through real-time communication. GuardsPro Messenger enables guards, supervisors, and dispatchers to share instructions, updates, and alerts instantly for smoother coordination and faster response across all site operations.",
            bulletPoints: [
                "Improve team coordination with instant, role-based communication",
                "Deliver critical updates and instructions without delays or confusion",
                "Enhance on-ground awareness for quicker response actions"
            ],
            image: OverviewA,
            alt: 'Live Data Insights'
        },
        {
            id: 2,
            title: "Automate Site Security Operations With Real-Time Actionable Insights",
            description: "Gain control over your security operations with clear, real-time data that supports faster and more informed action. From live GPS tracking to automated reporting and activity updates, GuardsPro helps security teams shift from reactive responses to proactive decision-making.",
            bulletPoints: [
                "Strengthen accountability across the entire security workforce",
                "Support faster, well-informed decisions using real-time insights",
                "Improve resource planning overall efficiency across sites"
            ],
            image: OverviewB,
            alt: 'Team Communication'
        },
        {
            id: 3,
            title: "Simplify and Automate Guard Scheduling for Smarter Shift Management",
            description: "Eliminate manual scheduling challenges with GuardsPro’s smart scheduling system. Assign shifts by experience, manage time-off efficiently, and ensure uninterrupted coverage. Keep schedules updated in real time to quickly adapt and maintain smooth security operations.",
            bulletPoints: [
                "Maintain consistent organization across all post sites",
                "Ensure flexible and reliable shift planning for guards",
                "Reduce scheduling errors and improve overall efficiency"
            ],
            image: OverviewC,
            alt: 'Guard Scheduling'
        },
    ],
}) => {
    return (

        <div className="2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto">
            {mediaContentData.map((item, index) => {
                const isReverse = index % 2 === 1;
                const TextContent = (
                    <div className='col-span-1 lg:col-span-6'>
                        <h3 className="text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] font-semibold text-[#1A1A1A] jakarta-sans mb-4 sm:mb-6 md:mb-8">
                            {item.title}
                        </h3>
                        {Array.isArray(item.description) ? (
                            item.description.map((para, index) => (
                                    <p key={index} className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[32px] tracking-normal text-[#333333] mb-4 md:mb-8">
                                        {para}
                                    </p>
                                ))
                            ) : (
                            <p className="text-[16px] lg:text-[18px] leading-[24px] lg:leading-[32px] tracking-normal text-[#333333] mb-6 md:mb-8">
                                {item.description}
                            </p>
                        )}
                        {item.bulletPoints.map((point, pointIndex) => (
                            <div key={pointIndex} className='flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4'>
                                <Image src={check} alt='check' className='w-4 h-4 sm:w-5 sm:h-5 mt-2 sm:mt-2' />
                                <p className='font-semibold text-[18px] leading-[28px] text-[#1A1A1A]'>{point}</p>
                            </div>
                        ))}
                    </div>
                );

                const ImageContent = (
                    <div className='col-span-1 lg:col-span-6'>
                        <Image src={item.image} alt={item.title} className='w-full max-w-[640px] md:max-w-none mx-auto md:mx-0' />
                    </div>
                );

                return (
                    <div key={index} className={`grid grid-cols-1 lg:grid-cols-12
                            gap-y-6 lg:gap-y-0 lg:gap-x-8 xl:gap-x-12
                            items-center rounded-4xl
                            py-8 md:py-16 lg:py-[60px] xl:py-[80px]
                            ${index !== mediaContentData.length - 1 }
                            ${isReverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}
                        `}>
                        {TextContent}
                        {ImageContent}
                    </div>
                );
            })}
        </div>

    )
}

export default OptimizeGuardManagement