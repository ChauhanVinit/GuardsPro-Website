"use client";
import React from "react";
import Image from "next/image";
import Button from "@/app/utils/Button";
import { ArrowRight } from '@/app/data/hugeicons'
import { useRouter } from "next/navigation";

const SchedulingProcess = ({ schedulingProcessing }) => {
  const router = useRouter();
  return (
    <section className="bg-[#D0EEFC40]">
      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-8 sm:py-10 lg:py-[80px]">
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-[80px]">
          <div className="w-full">
            <Image src={schedulingProcessing.image} alt="Scheduling Process" className="w-full h-auto" priority/>
          </div>

          <div>
            <p className="text-[17px] tracking-[0px] font-semibold text-[#2944CC] mb-2">
              <span className="relative px-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                {schedulingProcessing.tag}
              </span>
            </p>
            <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] text-[#1A1A1A] tracking-[-1px] font-semibold mb-4">
              {schedulingProcessing.heading}
            </h2>
            <p className="text-[#333333] text-[18px] lg:text-[20px] leading-[30px] lg:leading-[32px] tracking-[0px] mb-6 max-w-lg">
              {schedulingProcessing.description}
            </p>
            <div className="mt-6 sm:mt-8">
              <Button variant="outline" onClick={() => router.push("/demo-request")} icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                <span className="w-full text-left">
                  See interactive demo
                </span>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {schedulingProcessing?.schedulingData?.map((item) => (
            <div key={item.id} className="bg-[#FFFFFF] p-8 rounded-[32px] transition">
              <div className="w-10 h-10 flex items-center justify-center bg-blue-50 rounded-lg mb-4">
                <Image src={item.icon} alt={item.title} width={40} height={40}/>
              </div>

              <h4 className="text-[18px] lg:text-[20px] leading-[26px] lg:leading-[28px] text-[#1A1A1A] tracking-[-0.5px] font-semibold mb-2">
                {item.title}
              </h4>
              <div className="w-full h-[0.5px] bg-[#B4BBCC] opacity-30 mb-3"></div>

              <p className="text-[16px] leading-[24px] text-[#666666] tracking-[0px]">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default SchedulingProcess;