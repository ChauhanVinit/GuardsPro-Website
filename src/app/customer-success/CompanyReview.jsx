"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { AngleLeft, AngleRight, QuoteIcon } from "@/app/data/hugeicons";
import forwardslash from "@/assets/images/forward-slash.svg";
import clientA from "@/assets/images/Edward-Tomlin-Profile.svg";
import clientB from "@/assets/images/person-02.svg";
import clientC from "@/assets/images/person-03.svg";
import clientD from "@/assets/images/person-04.svg";
import clientE from "@/assets/images/person-05.svg";
import clientF from "@/assets/images/person-06.svg";
import clientG from "@/assets/images/person-07.svg";

const testimonialsData = [
    {
        id: 1,
        clientName: "Edward Tomlin",
        clientDesignation: "Crescent Valley Security",
        clientImage: clientA,
        clientQuote: "Ever since we started using GuardsPro, our company has improved the way we serve our clients. They appreciate the easy access to reports through the GuardsPro Client Portal. Its whole approach towards security patrol operations is unique when compared to other systems.",
    },
    {
        id: 2,
        clientName: "Kevin W.",
        clientDesignation: "Product Manager",
        clientImage: clientA,
        clientQuote: "Security Direct Protective Service faced limitations with their previous guard tour system, which lacked GPS tracking, real-time updates on incidents...",
    },
    {
        id: 3,
        clientName: "Kevin W.",
        clientDesignation: "Product Manager",
        clientImage: clientA,
        clientQuote: "Based in San Francisco, All Star Security USA, a leading security provider in the industry, offers security solutions to commercial facilities and enterprises...",
    },
];


const CompanyReview = () => {
    const mainRef = useRef(null);
    const syncRef = useRef(null);
    const [current, setCurrent] = useState(0);
    const total = testimonialsData.length;

    const handleMove = (_splide, newIndex) => {
        setCurrent(newIndex);
    };

    useEffect(() => {
        if (mainRef.current && syncRef.current) {
            mainRef.current.sync(syncRef.current);
        }
    }, []);
    return (
        <div className='w-full bg-[#F9FAFB] py-8 lg:py-[40px]'>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
                <Splide
                    aria-label="Case Study Images"
                    options={{
                        type: "loop",
                        perPage: 1,
                        perMove: 1,
                        pagination: false,
                        arrows: false,
                        gap: '16px',
                        drag: false,
                        speed: 600,
                        easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                        waitForTransition: true,
                    }}
                    ref={(el) => {
                        mainRef.current = el?.splide;
                    }}
                    onMoved={handleMove}>
                    {testimonialsData.map((item) => (
                        <SplideSlide key={item.id} className="p-6 lg:p-10 rounded-4xl bg-white">
                            {/* <span className="text-[#E8EEFB] flex justify-center">
                                <QuoteIcon size="44px" color="currentColor" />
                            </span> */}
                            <h3 className="mt-4 text-center text-2xl lg:text-[28px] xl:text-3xl 2xl:text-[32px] leading-8 xl:leading-10 tracking-[-1px] text-dark font-semibold mb-8 lg:mb-12">{item.clientQuote}</h3>
                            <div className="w-full max-w-14 h-[3px] mx-auto bg-[#D0D5DD]"></div>
                            <div className="text-center w-full">
                                <div className="mt-6 text-left inline-flex items-center gap-4">
                                    <Image src={item.clientImage} alt={item.clientName} className="w-[60px] h-[60px]" />
                                    <div>
                                        <h4 className="jakarta-sans text-base lg:text-lg xl:text-xl  text-dark font-bold">{item.clientName}</h4>
                                        <p className="jakarta-sans text-base 2xl:text-lg !leading-6 lg:!leading-7 text-gray-light font-medium">{item.clientDesignation}</p>
                                    </div>
                                </div>
                            </div>
                        </SplideSlide>
                    ))}
                </Splide>

                <div className="pt-8 lg:pt-10 flex items-center justify-between">
                    <div className="inline-flex items-end gap-2">
                        <span className="text-lg lg:text-xl font-semibold text-[#262F48]">
                            {current + 1 < 10 ? `0${current + 1}` : current + 1}
                        </span>
                        <Image src={forwardslash} className="w-5 h-5" alt="Slash"/>
                        <span className="text-lg lg:text-xl font-semibold text-[#cbcfd7]">
                            {total < 10 ? `0${total}` : total}
                        </span>
                    </div>
                    <div className="inline-flex items-center gap-4">
                        <button onClick={() => mainRef.current.go("<")} className="w-12 h-12 rounded-full border border-[#B4BBCC] flex items-center justify-center cursor-pointer" aria-label="pagination">
                            <AngleLeft />
                        </button>
                        <button onClick={() => mainRef.current.go(">")} className="w-12 h-12 rounded-full border border-[#B4BBCC] flex items-center justify-center cursor-pointer" aria-label="pagination">
                            <AngleRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyReview;
