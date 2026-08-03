"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/app/utils/Button";
import { ArrowRight } from '@/app/data/hugeicons'
import { useRouter } from "next/navigation";

const TimeclockSection = ({ timeClockFeatures }) => {
  const router = useRouter();

  if (!timeClockFeatures) return null;

  const { label, title, description, button, image, features = [] } =
    timeClockFeatures;

  return (
    <section className="bg-[#D0EEFC40] w-full  xl:px-0 px-4 mx-auto py-8 md:py-16 lg:py-[60px] xl:py-[80px]">
      <div className="2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            {label && (
              <p className="text-[17px] tracking-[-0.5] font-semibold text-[#2944CC] mb-2">
                <span className="relative px-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                  {label}
                </span>
              </p>
            )}

            {title && (
              <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] text-[#1A1A1A] tracking-[-1px] font-semibold mb-4">
                {title}
              </h2>
            )}

            {description && (
              <p className="text-gray-600 text-base max-w-lg mb-6">
                {description}
              </p>
            )}

            <div className="mt-6 sm:mt-8">
              <Button variant="outline" onClick={() => router.push("/demo-request")} icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                <span className="w-full text-left">
                  See interactive demo
                </span>
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            {image && (
              <Image src={image} alt="Time Clock" width={500} height={400} className="w-full max-w-lg"/>
            )}
          </div>
        </div>

        {features.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:mt-16 lg:mt-[60px] xl:mt-[80px]">
            {features.map((item) => (
              <div key={item.id} className="bg-[#FFFFFF] rounded-[32px] p-8 transition">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-50 mb-4">
                  {item.icon && (
                    <Image src={item.icon} alt={item.title} width={50} height={50}/>
                  )}
                </div>
                <h4 className="text-[#1A1A1A] font-semibold text-[20px] leading-[28px] tracking-[-0.5px]">
                  {item.title}
                </h4>
                <div className="border-t-[0.5px] border-[#B4BBCC]/50 my-[16px]"></div>
                <p className="text-[#666666] text-[16px] leading-[24px] tracking-[0px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default TimeclockSection;