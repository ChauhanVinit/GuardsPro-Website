"use client";
import React from 'react'
import Button from '../utils/Button';
import { ArrowRight } from '../data/hugeicons';
import securityService from "@/assets/images/security-service.svg";
import aoi from "@/assets/images/aoi.svg";
import snowbird from "@/assets/images/snowbird.svg";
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
import FreeTrial from '../components/HomeComponents/FreeTrial';
import Schedule from './Schedule';
import bgImage from "@/assets/images/gwpHeroBg.png";
import Link from 'next/link';
import GuardEXCircle from "@/assets/images/GuardEX-Circle.png";
import SteadFeaistCircle from "@/assets/images/SteadFeaist-Circle.png";
import MozsecurityCircle from "@/assets/images/Mozsecurity-Circle.png";

import TrustedBySection from  './TrustedBySection'

const images = [
    { src: securityService, alt: "security service logo" },
    { src: snowbird, alt: "snowbird  logo" },
    { src: aoi, alt: "aoi logo" },
    { src: GuardEXCircle, alt: "GuardEX logo" },
    { src: SteadFeaistCircle, alt: "SteadFeaist logo" },
    { src: MozsecurityCircle, alt: "Mozsecurity logo" },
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
const SuccessStories = () => {
    return (
        <>
            <div className='relative bg-cover bg-center bg-no-repeat pt-24 lg:pt-[142px] pb-10 xl:pb-16 2xl:pb-20' style={{ backgroundImage: `url(${bgImage.src})` }}>
                <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto'>
                    <h1 className="text-[32px] lg:text-[56px] leading-[40px] lg:leading-[64px] tracking-[-1px] text-[#1A1A1A] font-semibold max-w-4xl text-left lg:text-center mx-auto">
                        See How Leading Security Companies Scale With GuardsPro
                    </h1>
                    <p className="font-semibold text-[20px] lg:text-[24px] leading-[120%] tracking-[0] text-[#0C2459] text-left lg:text-center mt-4 xl:mt-6">Large Number of Security Teams Trust GuardsPro To Manage Their Operations</p>
                    <div className="mt-6 lg:mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="https://app.guardspro.com/register" className="w-full sm:w-auto">
                            <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2F4ED8] text-white font-semibold text-sm lg:text-base hover:bg-[#1F3399]">
                                <span className="w-full text-left">
                                    Sign Up For Free
                                </span>
                            </Button>
                        </Link>

                        <Link href="/demo-request" className="w-full sm:w-auto">
                            <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" iconColor="#1D2939" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                <span className="w-full text-left">
                                    View Demo
                                </span>
                            </Button>
                        </Link>
                    </div>
                    <div>
                        <TrustedBySection />
                        {/* <div className="flex flex-wrap justify-center items-center gap-4 ">
                            {[...images].map((item, index) => (
                                <Image key={index} src={item.src} alt={'Story' + index} className="w-auto max-w-[94px]"/>
                            ))}
                        </div> */}
                    </div>
                </div>
            </div>
            {/* <FeturedCustomer /> */}
            <Schedule />
            <FreeTrial />
        </>
    )
}

export default SuccessStories;