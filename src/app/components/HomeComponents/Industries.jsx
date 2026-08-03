"use client";
import React from "react";
import Image from "next/image";
import industriesImg from "@/assets/images/Landingpage/Industries-image.avif";
import Tag from "@/app/utils/Tag";
import Heading from "@/app/utils/Heading";
import securityFirms from "@/assets/images/Security-Firms.svg";
import corporateSecurity from "@/assets/images/Corporate-Security.svg";
import healthcareSecurity from "@/assets/images/Healthcare-Security.svg";
import governmentOffices from "@/assets/images/Government-Offices.svg";
import campusSecurity from "@/assets/images/Campus-Security.svg";
import residentialCommunities from "@/assets/images/Residential-Communities.svg";
import Link from "next/link";
import check from '@/assets/images/tick-03.svg'
import { ArrowUpRight } from "@/app/data/hugeicons";
import freeTrial from '../../../assets/images/Freetrailimg.png'

const industriesData = [
    {
        icon: securityFirms,
        title: "Security Firms",
        path: "/security-firms",
    },
    {
        icon: corporateSecurity,
        title: "Corporate Security",
        path: "/corporate-security",
    },
    {
        icon: healthcareSecurity,
        title: "Healthcare Facility",
        path: "/healthcare-facilities",
    },
    {
        icon: governmentOffices,
        title: "Government Offices",
        path: "/government-offices",
    },
    {
        icon: campusSecurity,
        title: "Campus Security",
        path: "/campus-security",
    },
    {
        icon: residentialCommunities,
        title: "Residential Communities",
        path: "/residential-communities-security",
    },
];
const dashboardFeatures = [
    "Adapt Quickly To Any Security Environment",
    "Manage Guards, Clients, And Sites In One Place",
    "Deliver High-Quality Security Services Every Time",
];

const Industries = () => {
    return (
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-8 lg:py-[80px]">
            <div className="w-full grid grid-cols-1 lg:grid-cols-11 gap-8 lg:gap-12 xl:gap-16 items-start">
                <div className="col-span-1 lg:col-span-5">
                    <span className={`lg:text-[17px] text-[12px] lg:leading-[24px] tracking-[0px] font-semibold capitalize text-[#2944CC] px-5 relative
                        before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]`}>
                            Security Management That Scales With Your Business
                    </span>
                    <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize mb-10">Built for Security Teams Across Every Industry</h2>
                    <Image src={industriesImg} alt="Industries Image" className="w-full max-w-[550px] mx-auto" />
                </div>
                <div className="col-span-1 lg:col-span-6 grid grid-cols-12 gap-2 sm:gap-4 ">
                    {
                        industriesData.map((industry, index) => (
                            <Link href={industry.path} 
                                key={index} className="relative overflow-hidden col-span-12 sm:col-span-6 group p-6 sm:p-6 rounded-2xl
                                bg-[linear-gradient(91.53deg,rgba(146,193,255,0.2)_2.81%,rgba(217,234,255,0.2)_98.03%)]">

                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[linear-gradient(91.53deg,rgba(146,193,255,0.3)_2.81%,rgba(217,234,255,0.3)_98.03%)] transition-opacity duration-200 ease-out"/>

                                <div className="relative flex lg:items-start items-center justify-between">
                                    <div className="flex items-center sm:items-start sm:flex-col gap-3 xl:gap-4 2xl:gap-6">
                                        <Image src={industry.icon} alt={industry.title} className="w-10 h-10 2xl:w-[50px] 2xl:h-[50px]"/>

                                        <h3 className="text-[18px] lg:text-[20px] font-semibold tracking-[-0.5px] text-[#1A1A1A] group-hover:text-[#2944CC] transition-colors duration-300">
                                            {industry.title}
                                        </h3>
                                    </div>

                                    <div className="relative h-7 min-w-7 2xl:h-8 2xl:min-w-8 rounded-full inline-flex items-center justify-center border border-[#B4BBCC] overflow-hidden group-hover:bg-[#0057c2] group-hover:border-[#2F4ED8] transition-all duration-300">
                                        <ArrowUpRight size="14px" className="absolute text-[#1A1A1A] transition-all duration-300 translate-x-0 translate-y-0 opacity-100 group-hover:translate-x-6 group-hover:-translate-y-6 group-hover:opacity-0 group-hover:invisible"/>
                                        <ArrowUpRight size="14px" className="absolute text-white transition-all duration-300 -translate-x-6 translate-y-6 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"/>
                                    </div>
                                </div>
                            </Link>
                        ))
                    }
                    <div className="col-span-12 p-4 sm:pb-0 sm:pr-0  rounded-2xl bg-gradient-to-r from-[#CDFFC9]/40 to-[#F1FEEA]/40 border border-[#2BFF51] mt-6">
                        <h3 className="text-[20px] leading-[28px] tracking-[0px] font-semibold text-[#1A1A1A] mb-4">
                            From One Central Dashboard:
                        </h3>
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col gap-3">
                                {dashboardFeatures.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-2 lg:gap-4">
                                        <Image src={check} alt="check" />
                                        <p className="text-[12px] leading-[16px] lg:text-[14px] lg:leading-[20px] tracking-[0px] font-normal text-[#1A1A1A]">{feature}</p>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <Image src={freeTrial} alt="Free Trial Illustration" className="w-[242px] hidden sm:block" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Industries