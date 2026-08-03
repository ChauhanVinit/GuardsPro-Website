"use client"
import React from "react"
import Image from "next/image"

const SiteControl = ({ siteControl = {} }) => {
    const { headingTag, title, features = [], image } = siteControl

    if (!features.length) return null

    return (
        <section className="w-full bg-[#F5FAFF] py-8 lg:py-20">
    <div className="2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <p className="text-[17px] tracking-[-0.5] font-semibold text-[#0057C2] mb-2">
                    <span className="px-4 relative tracking-normal before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-1.5 after:h-1.5 after:rounded-full after:bg-[#1F95FF]">
                        {headingTag}
                    </span>  
                </p>
                <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] font-semibold text-[#1A1A1A]">{title}</h2>
            </div>

            {/* Increased the gap here using lg:gap-20 and xl:gap-[100px] */}
            <div className="grid md:grid-cols-2 gap-10 lg:gap-20 xl:gap-[100px] items-center">
                <div className="w-full">
                    {image && (
                        <Image src={image} alt="Site Control" className="rounded-xl w-full h-auto"/>
                    )}
                </div>

                <div className="space-y-5">
                    {features.map((item, index) => (
                        <div key={index} className="bg-[#ffffff] rounded-[24px] p-[20px] flex flex-col gap-[8px]">
                            <h3 className="text-[20px] md:text-[20px] leading-[28px] text-[#1A1A1A] font-semibold">
                                {item.title}
                            </h3>
                            <p className="text-[14px] leading-[20px] text-[#666666]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    </div>
</section>
    )
}

export default SiteControl
