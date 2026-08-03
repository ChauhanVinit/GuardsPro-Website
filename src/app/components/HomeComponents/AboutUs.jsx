"use client";
import React from "react";
import Tag from "@/app/utils/Tag";
import Heading from "@/app/utils/Heading";
import Image from "next/image";
import videoBanner from '@/assets/images/About-us-video-img.png'
import forwardSlash from '@/assets/images/forward-slash.svg'

const stats = [
  {
    title: "1,200 technicians and experts",
    value: "3 K+",
    description: "Site Tours Conducted",
  },
  {
    title: "We operate in 40 countries.",
    value: "0.5 M+",
    description: "Hourly Reports",
  },
  {
    title: "Over 100 projects in 2024",
    value: "7 K+",
    description: "Incidents Reported",
  },
];

const AboutUs = () => {
  return (
    <div className="w-full xs:container xl:max-w-[1240px] mx-auto px-4 xs:px-0 py-8 lg:py-10 xl:py-20">
      <div className="px-0 lg:px-10  xl:px-17">
        <div className="">
          <Image src={videoBanner} alt="" className=" w-full" />
        </div>
      </div>
      <div className="grid col-span-1 lg:grid-cols-12 gap-6  lg:gap-10 xl:gap-12 mt-8 xl:mt-28">
        {stats.map((stat, idx) => (
          <div key={stat.title} className={`col-span-1 lg:col-span-4 p-3 lg:p-6 border-l border-l-[#2F3958]/20`}>
            <h3 className="text-lg xl:text-xl xl:!leading-7 font-semibold text-[#262F48] tracking-[-0.5px] pb-6 border-b border-b-[#2F3958]/20">
              {stat.title}
            </h3>
            <div className="flex items-end gap-2 mt-4">
              <h1 className="text-[32px] !leading-10 xl:text-[40px]  xl:!leading-[1.2] tracking-[-1px] font-semibold  text-dark">{stat.value}</h1>
              <Image src={forwardSlash} alt="" className="w-5 h-5" />
              <h3 className="text-base font-normal text-dark">{stat.description}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
