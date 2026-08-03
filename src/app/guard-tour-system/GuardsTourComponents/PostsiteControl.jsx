"use client"
import React from "react"
import Image from "next/image"

const PostsiteControl = ({ granularPostSiteControl = {} }) => {
    const { headingTag, title, cards = [] } = granularPostSiteControl

    const topCards = cards.filter((c) => c.size === "large")
    const bottomCards = cards.filter((c) => !c.size)

    return (
        <section className="w-full py-[32px] lg:py-20 bg-[#F5F9FC]">
            <div className="max-w-[1240px] mx-auto px-4">
                <div className="text-center mb-16">
                    <p className="text-[17px] tracking-[-0.5px] font-semibold text-[#0057C2] mb-2">
                        <span className="px-4 relative tracking-normal before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-1.5 after:h-1.5 after:rounded-full after:bg-[#1F95FF]">
                            {headingTag}
                        </span>  
                    </p>
                    <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] font-semibold text-[#1A1A1A]">{title}</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    {topCards.map((card) => (
                        <div key={card.id} className="bg-white rounded-[32px] p-8 shadow-[0px_1px_2px_0px_#0000000D]">
                            {card.icon && (
                                <Image src={card.icon} alt="Card Icon" width={48} height={48} className="block mb-4" />
                            )}
                            <h3 className="font-semibold text-[20px] leading-[28px] tracking-[0px] md:text-[20px] md:leading-[28px] mb-3 text-left text-[#1A1A1A]">{card.title}</h3>
                            <p className="text-[#666666] text-[16px] leading-[24px] tracking-[0px] md:text-[16px] md:leading-[24px] mb-6 text-left">{card.description}</p>
                            {card.image && (
                                <Image src={card.image} alt={card.title} width={640} height={360} className="w-full h-auto rounded-xl"/>
                            )}
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {bottomCards.map((card) => (
                        <div key={card.id} className="bg-[#FFFFFF] rounded-[32px] px-[32px] py-[27px] flex flex-col shadow-[0px_4px_12px_#0000000D]">
                            {card.icon && (
                                <Image src={card.icon} alt="Card Icon" width={48} height={48} className="block mb-4" />
                            )}
                            <h3 className="font-semibold text-[20px] leading-[28px] tracking-[0px] md:text-[20px] md:leading-[28px] mb-3 text-left text-[#1A1A1A]">{card.title}</h3>
                            <p className="text-[#666666] text-[16px] leading-[24px] tracking-[0px] md:text-[16px] md:leading-[24px] mb-6 text-left">{card.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default PostsiteControl
