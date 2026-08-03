"use client"
import React, { useRef } from "react";

export default function CoreFeatures({ ControlPrimisesSection }) {
    const { title, video } = ControlPrimisesSection;
    const videoRef = useRef(null);

    return (
        <section className="w-full flex justify-center">
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] bg-[#FAFAFC] rounded-3xl px-10 py-8 lg:py-[80px] mb-8 lg:mb-[80px] text-center">                
                <h2 className={`text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center`}>
                    {title}
                </h2>
                <div className="flex justify-center items-center mt-8">
                    <div className="relative">
                        <video ref={videoRef} src={video} loop muted autoPlay playsInline preload="auto" className="w-full h-auto rounded-2xl"/>
                    </div>
                </div>
            </div>
        </section>
    );
}