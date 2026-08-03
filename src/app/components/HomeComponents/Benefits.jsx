"use client";
import React from "react";
import Heading from "@/app/utils/Heading";
import Tag from "@/app/utils/Tag";
import Button from "@/app/utils/Button";
import { ArrowRight } from "@/app/data/hugeicons";
import Link from "next/link";
const benefitsData = [
    {
        id: 1,
        title: "Address Accountability",
        videoPath: "/videos/Address-Accontability.mp4",
        videoPath1: "/videos/Address-Accontability.mov",
    },
    {
        id: 2,
        title: "Deliver Quality",
        videoPath: "/videos/Deliver-Quality.mp4",
        videoPath1: "/videos/Deliver-Quality.mov",
    },
    {
        id: 3,
        title: "Stay Organized",
        videoPath: "/videos/Stay-Organized.mp4",
        videoPath1: "/videos/Stay-Organized.mov",
    },
    {
        id: 4,
        title: "Simplify Reporting",
        videoPath: "/videos/Simplify-Reporting.mp4",
        videoPath1: "/videos/Simplify-Reporting.mov",
    }
]

const Benefits = () => {
    return (
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-8 lg:py-10 xl:py-16 2xl:py-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
                <div>
                    <Tag title="One Security System, Many Solutions" />
                    <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">The Benefits Of GuardsPro At A Glance</h2>
                </div>
                <Link href='/guard-tour-system-benefits'>
                    <Button variant="outline" icon={ArrowRight} iconSize="16px" className={'!py-3 max-w-[210px] text-primary hover:text-white hover:bg-[#0C2459]'}>
                        View All Benefits
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-12 gap-4 mt-8 lg:mt-10 xl:mt-[60px]">
                {benefitsData.map((item) => (
                    <div key={item.id} className="col-span-6 lg:col-span-3 flex flex-col gap-6 items-center justify-center p-4 lg:py-10 lg:px-6 rounded-2xl bg-white shadow-[0px_29px_34px_0px_rgba(0,0,0,0.04)]">
                        <video className="w-auto h-21" muted autoPlay loop playsInline>
                            <source src={item.videoPath1} type="video/quicktime" />
                            <source src={item.videoPath} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <h3 className="text-[20px] xl:text-[24px] leading-[28px] xl:leading-[32px] tracking-[-0.5px] font-semibold text-center text-[#1A1A1A] break-words whitespace-pre-line">{item.title.replace(' ', '\n')}</h3>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Benefits