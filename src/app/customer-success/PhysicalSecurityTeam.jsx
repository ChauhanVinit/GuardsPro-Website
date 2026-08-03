"use client";
import React from 'react'
import Image from 'next/image';
import securityService from "@/assets/images/security-service.svg";
import midwest from "@/assets/images/midwest.svg";
import aoi from "@/assets/images/aoi.svg";
import campbell from "@/assets/images/campbell.svg";
import snowbird from "@/assets/images/snowbird.svg";
import kingSecurity from "@/assets/images/king-security.svg";
import rangitki from "@/assets/images/rangitki.svg";
import sss from "@/assets/images/sss.svg";
import privateSecurity from "@/assets/images/privateSecurity.svg";
import vipSecurityService from "@/assets/images/vip-security-service.svg";
import security from "@/assets/images/security.svg";
import protectionGoup from "@/assets/images/protection-group.svg";
import criticalProtection from "@/assets/images/critical-protection-1.svg";
import buford from "@/assets/images/buford-1.svg";
import pip from "@/assets/images/pip.svg";
import bajan from "@/assets/images/bajan.svg";
import vz from "@/assets/images/vz.svg";
import atf from "@/assets/images/atf-1.svg";
import elite from "@/assets/images/elite.svg";

import TrustedBySection from "../case-studies/TrustedBySection"

const images = [
    { src: securityService, alt: "security service logo" },
    { src: snowbird, alt: "snowbird  logo" },
    { src: aoi, alt: "aoi logo" },
    { src: campbell, alt: "campbell guard logo" },
    { src: midwest, alt: "midwest logo" },
    { src: kingSecurity, alt: "kingSecurity logo" },
    { src: rangitki, alt: "Armor Group logo" },
    { src: sss, alt: "sss logo" },
    { src: privateSecurity, alt: "private security logo" },
    { src: vipSecurityService, alt: "vip security service logo" },
    { src: security, alt: "security logo" },
    { src: protectionGoup, alt: "protection group  logo" },
    { src: criticalProtection, alt: "critical protection logo" },
    { src: buford, alt: "buford logo" },
    { src: pip, alt: "pip logo" },
    { src: bajan, alt: "bajan logo" },
    { src: vz, alt: "vz logo" },
    { src: atf, alt: "atf logo" },
    { src: elite, alt: "elite logo" },
];
const PhysicalSecurityTeam = () => {
    return (
        <div className='bg-[#F5FAFF]'>
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 m-auto text-center py-8 lg:py-[80px]">
                <h3 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">Trusted by Large Number of Security Teams Worldwide</h3>
                <p className="text-[18px] xl:text-[20px] leading-[30px] xl:leading-[32px] tracking-[0px] text-[#333333] max-w-[940px] mx-auto font-normal mt-4 xl:mt-6">Leading physical security teams rely on GuardsPro to streamline operations, strengthen accountability, and deliver exceptional service every day.</p>
                <div>

                    <TrustedBySection />

                    {/* <div className="flex flex-wrap justify-center items-center lg:gap-3">
                        {[...images].map((item, index) => (
                            <Image key={index} src={item.src} alt={'Story' + index} className="w-auto max-h-16 md:max-h-24 lg:max-h-28"/>
                        ))}
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default PhysicalSecurityTeam