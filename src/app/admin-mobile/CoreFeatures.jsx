"use client"
import React from "react";
import Image from "next/image";

export default function CoreFeatures({
    reportingSection,
    liveTrackSection,
    MobileExperienceSection,
}) {
    const sections = [
        {
            ...reportingSection,
            bg: "bg-[#FFFFF0]",
            reverse: false,
        },
        {
            ...liveTrackSection,
            bg: "bg-[#F5F7FF]",
            reverse: true,
        },
        {
            ...MobileExperienceSection,
            bg: "bg-[#F1FDF6]",
            reverse: false,
        },
    ];

    return (
        <div className="w-full">
            {sections.map((section, index) => {
                if (!section) return null;
                const { title, description, image, Image: altImage, points, bg, reverse } = section;
                const sectionImage = image || altImage;

                return (
                    <div
                        key={index}
                        className={`w-full 
                        2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] 
                        mx-auto 
                        my-8 lg:my-[60px] 
                        p-[40px] lg:p-[70px] 
                        ${bg}`}
                    >
                        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center`}>
                            <div className={`${reverse ? "lg:order-2" : ""}`}>
                                <h2 className="mt-2 text-[24px] sm:text-[26px] lg:text-[32px] leading-[32px] sm:leading-[34px] lg:leading-[40px] tracking-[-0.5px] text-[#1A1A1A] font-semibold">
                                    {title}
                                </h2>
                                <p className="mt-4 text-[14px] sm:text-[16px] lg:text-[18px] leading-[24px] sm:leading-[26px] lg:leading-[30px] text-[#333]">
                                    {description}
                                </p>

                                <div className="mt-4 space-y-3">
                                    {points?.map((item, i) => (
                                        <div key={i} className="flex items-start gap-3">
                                            <Image
                                                src={item.icon}
                                                alt="check"
                                                width={18}
                                                height={18}
                                                className="mt-1 shrink-0"
                                            />
                                            <p className="text-[14px] sm:text-[16px] lg:text-[18px] leading-[22px] sm:leading-[26px] lg:leading-[30px] text-[#1A1A1A] font-medium">
                                                {item.text}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={`flex justify-center ${reverse ? "lg:order-1" : ""}`}>
                                <Image
                                    src={sectionImage}
                                    alt={title}
                                    className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] h-auto object-contain"
                                />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}