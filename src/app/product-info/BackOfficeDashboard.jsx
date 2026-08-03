"use client"
import React from 'react'
import Image from 'next/image'
import check from '@/assets/images/tick-03.svg'
import freeTrial from '../../assets/images/Product-Info/Operations-Dashboard-Security-Operations.avif'
import { ArrowRight } from '@/app/data/hugeicons'
import Button from '@/app/utils/Button'

const BackOfficeDashboard = ({ data, title = "The Central Command Center Of Your Security Operations" }) => {
    return (
        <div className="w-full py-8 lg:py-10">
            <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6">
                <div className="rounded-2xl border overflow-hidden bg-gradient-to-r from-[rgba(205,255,201,0.2)] to-[rgba(241,254,234,0.2)] border-[rgba(0,255,58,0.1)]">
                <div className="p-5 sm:p-8 lg:p-12">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-10 items-start">
                        <div>
                            <p className="text-sm sm:text-base font-semibold text-[#2944CC] mb-2">
                            <span className="relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                                Operations Dashboard
                            </span>
                            </p>

                            <h2 className="mb-6 text-xl sm:text-2xl lg:text-[32px] leading-snug text-[#1A1A1A] font-semibold">
                            {title}
                            </h2>

                            {data.map((feature, index) => (
                                <div key={index} className={`flex items-start gap-3 sm:gap-4 ${index !== data.length - 1 ? "mb-5" : ""}`}>
                                    <Image src={check} alt="check" className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0"/>
                                    <div>
                                        {feature.title && (
                                            <h4 className="text-base sm:text-lg font-semibold text-[#1A1A1A] mb-1">
                                            {feature.title}
                                            </h4>
                                        )}
                                        <p className="text-sm sm:text-base text-[#555] leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                                ))}
                                <div className="mt-6 sm:mt-8">
                                    <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto">
                                        Download Guide
                                    </Button>
                                </div>
                            </div>

                            <div className="flex justify-center xl:justify-end">
                                <Image src={freeTrial} alt="Dashboard Preview" className="w-full max-w-[480px] sm:max-w-[560px] h-auto" />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BackOfficeDashboard
