"use client"
import React from "react"
import Image from "next/image"
import BadgingStar from '@/assets/images/Badging-Star.svg'
import BadgingTime from '@/assets/images/Badging-Time.svg'
import badgingcheck from '@/assets/images/badging-check.svg'

const HumancapitalSection = ({ humanCapital = {} }) => {
    const { headingTag, title, cards = [] } = humanCapital || {}
    if (!cards.length) return null

    return (
        <section className="w-full py-[32px] lg:py-[80px] bg-[#F5FAFF]">
            <div className="max-w-[1240px] mx-auto px-4">
                <div className="text-center mb-8 lg:mb-14">
                    <p className="text-[17px] tracking-[-0.5] font-semibold text-[#0057C2] mb-2">
                        <span className="px-4 relative tracking-normal before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-1.5 after:h-1.5 after:rounded-full after:bg-[#1F95FF]">
                            {headingTag}
                        </span>  
                    </p>
                    <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] font-semibold text-[#1A1A1A]">{title}</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card) => (
                        <div key={card.id} className="bg-[#FFFFFF] rounded-[32px] p-8 shadow-[0px_2px_20px_0px_#00000005] border border-[#F3F4F6] min-h-[220px] flex flex-col">
                            <div className="flex items-start justify-between mb-4">
                                {card.icon && (
                                    <div className="w-12 h-12 rounded-full bg-[#EEF2FF] flex items-center justify-center">
                                        <Image src={card.icon} alt="Card Icon" width={40} height={40} />
                                    </div>
                                )}
                                
                                {typeof card.matchScore === "string" && (
                                    <div className="text-right leading-tight">
                                        <p className="text-[10px] text-[#9CA3AF] uppercase leading-[15px] tracking-[0.25px]">AI Match</p>
                                        <p className="text-[24px] leading-[32px] tracking-[0px] font-semibold text-[#4F46E5]">{card.matchScore}</p>
                                    </div>
                                )}

                                {typeof card.matchScore === "object" && (
                                    <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center">
                                        <Image src={card.matchScore} alt="Match Score" width={18} height={18} />
                                    </div>
                                )}
                            </div>

                            <h3 className="font-semibold text-[20px] leading-[28px] tracking-[0px] md:text-[20px] md:leading-[28px] mb-3 text-left text-[#1A1A1A]">{card.title}</h3>
                            <p className="text-[#666666] text-[14px] leading-[20px] tracking-[0px] mb-6 text-left">{card.description}</p>

                            {card.badges && (
                                <div className="flex flex-wrap gap-2 mt-auto mb-3">
                                    {card.badges.map((badge, i) => {
                                    const badgeStyles = {
                                        EXECUTIVE: "bg-[#EEF2FF] text-[#6366F1]",
                                        CERTIFIED: "bg-[#E8F7EF] text-[#22A06B]",
                                        ARMED: "bg-[#F1F1F1] text-[#6B7280]",
                                    };

                                    const normalizedBadge = badge?.toUpperCase().trim();

                                    return (
                                        <span key={i} className={`px-3 py-1 text-[10px] font-medium rounded-full uppercase ${ badgeStyles[normalizedBadge] || "bg-gray-100 text-gray-600"}`}>
                                            {normalizedBadge}
                                        </span>
                                    );
                                    })}
                                </div>
                            )}

                            {typeof card.complianceRate === "number" && (
                                <div className="mt-auto">
                                    <div className="w-full h-[6px] bg-[#EFF6FF] rounded-full overflow-hidden mb-2">
                                        <div className="h-full bg-[#3B82F6] rounded-full" style={{ width: `${card.complianceRate}%` }}/>
                                    </div>

                                    <div className="flex justify-between text-[10px] text-[#9CA3AF] uppercase">
                                        <span>Compliance Rate</span>
                                        <span className="text-[#111827] font-medium">
                                            {card.complianceRate}% System-Wide
                                        </span>
                                    </div>
                                </div>
                            )}

                            {card.status && (
                                <div className="mt-auto pt-4 text-[10px] text-[#9CA3AF] uppercase flex items-center gap-2">
                                    <span>Status :</span>
                                    <span className="px-3 py-[3px] rounded-full bg-[#D1FAE5] text-[#047857] text-[10px] font-medium">
                                        {card.status}
                                    </span>
                                </div>
                            )}

                            {card.scoreDots && (
                            <div className="flex items-center mt-auto pt-4">
                                <div className="flex -space-x-2">
                                <span className="w-6 h-6 rounded-full flex items-center justify-center">
                                    <Image src={BadgingStar} alt="Badging Star"/>
                                </span>

                                <span className="w-6 h-6 rounded-full flex items-center justify-center">
                                    <Image src={BadgingTime} alt="Badging Time"  />
                                </span>

                                <span className="w-6 h-6 rounded-full flex items-center justify-center">
                                    <Image src={badgingcheck} alt="Badging Check" />
                                </span>
                                </div>
                            </div>
                            )}


                            {card.prediction && (
                            <div className="mt-auto pt-6 flex items-end justify-between gap-4">
                                
                                <div className="flex-1">
                                    <div className="w-full h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                                        <div className="h-full bg-[#1E293B]" style={{ width: "38%" }} />
                                    </div>
                                </div>

                                <p className="text-[10px] text-[#111827] uppercase tracking-[0.25px] leading-[15px] whitespace-nowrap">
                                    Predicting...
                                </p>
                            </div>
                            )}

                            {card.showBottomBar && (
                                <div className="mt-auto pt-4 flex gap-2">
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#FEE2E2]"></span>
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#F43F5E]"></span>
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#F43F5E]"></span>
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#FEE2E2]"></span>
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#F43F5E]"></span>
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#FEE2E2]"></span>
                                    <span className="h-[16px] w-[38.76px] rounded-full bg-[#F43F5E]"></span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HumancapitalSection
