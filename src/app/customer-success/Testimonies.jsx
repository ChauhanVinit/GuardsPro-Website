import Image from 'next/image';
import React from 'react'
import capterra from "../../assets/images/capterra.png"
import googlePlay from "../../assets/images/Google_Play-Logo.wine 1.png"
import softwareAdvice from "../../assets/images/software-advice-vector-logo 1.png"
import { QuoteIcon } from '../data/hugeicons'

const Testimonies = () => {
    const testimonials = [
        {
            quote: "It helps control our entire security operations and deployments within our physical security department, leading to significant growth in the quality of our services.",
            source: "Capterra",
            logo: capterra,
        },
        {
            quote: "GuardsPro excels as a remarkably easy-to-use and cost effective solution, elevating security guard management effortlessly with utmost efficiency.",
            source: "Google Play",
            logo: googlePlay,
        },
        {
            quote: "Having explored various patrol apps in the past, none have proven as invaluable as GuardsPro in enhancing our operational efficiency and security measures.",
            source: "Software Advice",
            logo: softwareAdvice,
        }
    ];

    const sourceColors = {
        "Capterra": { icon: "#FF9D28", bg: "#FFF6EB", border: "#FF9D28" },
        "Google Play": { icon: "#00F076", bg: "#EBFFF5", border: "#00F076" },
        "Software Advice": { icon: "#000000", bg: "#F5F5F5", border: "#BBADAD" },
    };

    const defaultColors = { icon: "#000000", bg: "#FFFFFF" };

    return (
        <div className="w-full py-8 lg:py-[80px] bg-[#F5FAFF]">
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto">
                <h2 className="mb-16 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">Testimonies Of Our Clients</h2>
                <div className="mt-10 2xl:mt-16 grid grid-cols-12 gap-6 lg:gap-8">
                    {testimonials.map((item, index) => {
                        const colors = sourceColors[item.source] || defaultColors;
                        return (
                            <div key={index} className="col-span-12 md:col-span-6 xl:col-span-4 p-[40px] rounded-[32px] flex flex-col h-full" style={{ backgroundColor: colors.bg, border: `1px solid ${colors.border}` }}>
                                <span style={{ color: colors.icon }}>
                                    <QuoteIcon size="44px" color={colors.icon} />
                                </span>
                                <p className="mt-6 mb-8 lg:mb-12 text-[24px] leading-[32px] tracking-[-0.5px] font-semibold text-[#1A1A1A]">
                                    {item.quote}
                                </p>
                                <div className="w-full max-w-14 h-[3px] bg-white"></div>
                                 <div className="mt-auto">
                                    <Image src={item.logo} alt={item.source} className="h-8 lg:h-10 w-auto" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}

export default Testimonies