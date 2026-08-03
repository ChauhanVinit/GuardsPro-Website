"use client"
import React from "react"
import Image from "next/image"
import check from '@/assets/images/check.svg'

const AssetSections = ({ mediaContentData = [] }) => {
    return (
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto px-4 pt-8 lg:pt-[80px]'>

            {mediaContentData.map((item, index) => {
                const isReverse = index % 2 === 1;
                return (
                    <div key={item.id} className={`grid lg:grid-cols-12 gap-10 items-center mb-8 lg:mb-[80px] ${isReverse ? 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1' : ''}`}>
                        <div className="lg:col-span-6">
                            <div className="rounded-2xl p-4 lg:p-6">
                                <Image src={item.image} alt={item.title} className="w-full h-auto object-contain"/>
                            </div>
                        </div>
                        <div className="lg:col-span-6">
                            <h3 className="text-[24px] lg:text-[32px] leading-[40px] tracking-[-1px] font-semibold text-[#1A1A1A] jakarta-sans mb-4 sm:mb-6 md:mb-8">
                                {item.title}
                            </h3>
                            <p className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[32px] tracking-normal text-[#333333] mb-2 md:mb-8">
                                {item.description}
                            </p>
                            <div className="space-y-4">
                                {item.bulletPoints?.map((point, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <Image src={check} alt="check" className="w-5 h-5 mt-1"/>
                                        <p className="font-semibold text-[18px] leading-[28px] tracking-[0px] text-[#1A1A1A]">
                                            {point}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default AssetSections