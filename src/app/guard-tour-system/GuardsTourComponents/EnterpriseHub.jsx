"use client"
import React from "react"
import Image from "next/image"

const EnterpriseHub = ({ data }) => {
    if (!data) return null

    return (
        <>
            <section className="py-8 lg:py-[80px] bg-white">
                <div className="max-w-[1240px] xl:px-6 mx-auto px-4 grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
                    <div>
                        <h5 className={`text-[17px] leading-[24px] 2xl:text-lg text-[#0057C2] tracking-[-0.5px] font-semibold relative pl-5
                            before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                            before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]`}>
                            {data.enterpriseHub.headingTag}
                        </h5>
                        <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] font-semibold text-[#1A1A1A] mb-6 leading-[48px]">
                            {data.enterpriseHub.title}
                        </h2>
                        <div className="space-y-4">
                            {data.enterpriseHub.cards.map((item) => (
                                <div key={item.id} className="flex items-start gap-4 px-[24px] py-[20px] rounded-[16px] bg-[#FFFFFF] shadow-[0px_1px_2px_0px_#0000000D]">
                                    <Image src={item.icon} alt={item.title} width={48} height={48} className="mt-1"/>
                                    <div>
                                        <h4 className="font-semibold text-[20px] leading-[28px] tracking-[0px] md:text-[20px] md:leading-[28px] mb-3 text-left text-[#1A1A1A]">{item.title}</h4>
                                        <p className="text-[#666666] text-[14px] leading-[20px] tracking-[0px] mb-6 text-left">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-full">
                        <Image src={data.enterpriseHub.image} alt="Enterprise Hub" className="w-full h-auto sm:w-[630px] sm:h-[450px]"/>
                    </div>
                </div>
            </section>

        </>
    )
}

export default EnterpriseHub
