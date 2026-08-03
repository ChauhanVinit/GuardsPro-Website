"use client"
import React from "react"
import Image from "next/image"
import LiveDemoIcon from '@/assets/images/Live-Demo-Icon.svg'
import TourCheck from '@/assets/images/Tour-Check-Icon.svg'
import Link from "next/link"
import Script from "next/script"
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'

const InteractiveProductTour = ({ data }) => {
    const tour = data.interactiveTour

    return (
        <section className="py-8 lg:py-20 bg-[#ffffff]">
            <div className="max-w-[1240px] mx-auto px-6">
                <div className="text-center mb-8 lg:mb-16">
                    <p className="text-[17px] tracking-[-0.5px] font-semibold text-[#0057C2] mb-2">
                        <span className="px-4 relative before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF] after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-1.5 after:h-1.5 after:rounded-full after:bg-[#1F95FF]">
                            {data.interactiveTour.headingTag}
                        </span>
                    </p>
                    <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] font-semibold text-[#1A1A1A] leading-[48px]">{data.interactiveTour.title}</h2>
                </div>

                <div className="grid gap-12 items-center mt-8">
                    <div>
                        <Script src="https://js.storylane.io/js/v2/storylane.js" strategy="lazyOnload"/>

                        <div className="sl-embed" style={{ position: "relative", width: "100%", aspectRatio: "1180 / 576", borderRadius: "10px", overflow: "hidden", boxShadow: "0px 0px 18px rgba(26, 19, 72, 0.15)", border: "1px solid rgba(63,95,172,0.35)",}}>
                            <iframe loading="lazy" className="sl-demo" src="https://demo.storylane.com/demo/v1oeh0r8hngx?embed=popup"
                            name="sl-embed"
                            allow="fullscreen"
                            allowFullScreen
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none",
                            }}/>
                        </div>
                    </div>

                    <div className="mb-4">
                        <div className="bg-[#FAFFFC] p-8 rounded-3xl border border-[#00CE5240] md:h-[301.25px]">
                            <h4 className="text-[20px] md:text-[20px] font-semibold text-[#111827] leading-[28px] md:leading-[28px] mb-6">
                                What You’ll Explore Inside
                            </h4>

                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-[20px]">
                                {tour.checklist.map((item, index) => (
                                    <li key={index} className="flex items-start gap-4">
                                        <span className="mt-1 flex items-center justify-center w-5 h-5">
                                            <Image src={TourCheck} alt="Tour Check icon" width={20} height={20}/>
                                        </span>

                                        <div>
                                            <p className="font-semibold text-[16px] md:text-[16px] leading-[24px] text-[#1A1A1A] tracking-[-0.5px]">{item}</p>
                                            <p className="text-[14px] leading-[20px] text-[#666666] tracking-0 mt-1">
                                                {getDescription(item)}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                <div>
            </div>
        </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {tour.cards.map((card) => (
                        <div key={card.id} className="text-center transition bg-white w-full h-[214px] p-4 lg:p-6 rounded-[24px] border border-[#DFE8F1] shadow-[0px_2px_15px_-3px_#00000008]">
                            <Image src={card.icon} alt={card.title} width={40} height={40} className="mx-auto mb-5"/>
                            <h4 className="font-semibold mb-3 text-[16px] leading-[24px] tracking-[-0.5px]" style={{ color: card.color }}>
                                {card.title}
                            </h4>
                            <p className="text-[14px] leading-[20px] text-[#666666] max-w-[270px] mx-auto">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col items-center text-center">
                    <Link href="/demo-request" className="w-full sm:w-auto">
                        <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2944CC] text-white font-semibold text-[16px] md:text-[17px] hover:bg-[#1F3399]">
                            <span className="w-full text-left">
                                Book a Demo Now
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}

function getDescription(title) {
    switch (title) {
        case "Live GPS Guard Tracking":
            return "View guard movement across all active sites on a clear map."
        case "Automated Post Site Orders":
            return "Share and confirm site-specific instructions for consistent execution."
        case "Real-time Incident Reporting":
            return "Capture and submit incidents with photos and videos as they happen."
        case "Guard Scheduling Overview":
            return "Plan shifts, assign guards, and manage coverage across all sites."
        case "Time & Attendance Tracking":
            return "Record shift check-ins and hours worked with accurate time logs."
        case "Payroll & Invoicing Demo":
            return "Convert approved shifts into accurate payroll and invoices."
        default:
            return ""
    }
}

export default InteractiveProductTour
