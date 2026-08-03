"use client";
import React from "react";
import Image from "next/image";
import bgImage from "@/assets/images/gwpHeroBg.png";

const Hero = ({ hero }) => {
  const { bannerImage, title, badge, company, details } = hero;
  return (
    <section className="relative bg-cover bg-center bg-no-repeat pt-30 pb-[60px]" style={{ backgroundImage: `url(${bgImage.src})` }}>
      <div className="max-w-[1240px] mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#1F95FF] rounded-full"></span>
            <p className="text-[17px] leading-[24px] font-semibold text-[#2944CC]">
              {badge}
            </p>
          </div>

          {company?.logo && (
            <div>
              <div className="flex items-center bg-[#F3F4F6] rounded-full px-2 py-1.5 w-fit gap-2">
                <div className="bg-white rounded-full p-1 shadow-sm">
                  <Image src={company.logo} alt="company logo" />
                </div>
                {company?.name && (
                  <p className="text-sm font-medium text-gray-800">
                    {company.name}
                  </p>
                )}
              </div>
            </div>
          )}

          <h2 className="text-[32px] lg:text-[48px] leading-[40px] lg:leading-[56px] tracking-[-1px] text-[#1A1A1A] font-semibold mb-8">
            {title}
          </h2>

          <div className="w-full rounded-[24px] px-6 py-5 border-[1.5px] border-white bg-white/35 backdrop-blur-[35.8px]">
            <div className="grid grid-cols-2 gap-x-16 gap-y-6">
              {details?.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Image src={item.icon} alt={item.label} className="mt-1" />
                  <div>
                    <p className="text-[16px] leading-[24px] tracking-[-0.5px] font-semibold text-[#2944CC]">
                      {item.label}
                    </p>
                    <p className="text-[16px] leading-[24px] text-[#333333]">
                      {item.Description || item.value}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>

        <div className="relative">
          <Image src={bannerImage} alt="Case Study" className="rounded-[20px] w-full h-auto object-cover" priority/>
        </div>

      </div>
    </section>
  );
};

export default Hero;