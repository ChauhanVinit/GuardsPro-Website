"use client";
import React from "react";
import Image from "next/image";
import { ArrowRight } from '@/app/data/hugeicons'
import Link from 'next/link'
import Button from '@/app/utils/Button'

const EstimateSection = ({ estimateSection }) => {
  const section = estimateSection;

  if (!section) return null;

  return (
    <section className="w-full bg-[#D0EEFC40]">
      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-8 lg:py-16 xl:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="mb-[16px]">
              <p className="text-[17px] tracking-[-0.5px] font-semibold text-[#0057C2] mb-3">
                  <span className="px-4 relative tracking-normal before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#1F95FF]">
                      {section.headingTag}
                  </span>  
              </p>
              <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] font-semibold text-[#1A1A1A]">{section.heading}</h2>
            </div>
            <p className="text-[18px] lg:text-[20px] leading-[28px] lg:leading-[32px] text-[#1A1A1A] mb-[32px]">
              {section.description}
            </p>
            <Link href="/demo-request" className="w-full sm:w-auto">
                <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                    <span className="w-full text-left">
                        See Interactive Demo
                    </span>
                </Button>
            </Link>
            
          </div>

          <div className="relative w-full">
            <Image src={section.image} alt="analytics preview" className="w-full h-auto object-contain" priority/>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 lg:mt-20">
          {section.cards.map((card) => (
            <div key={card.id} className="bg-white rounded-[32px] p-8">
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#f1f5f9] mb-4">
                <Image src={card.icon} alt={card.title} className="w-12 h-12"/>
              </div>
              <h3 className="text-[#1A1A1A] font-semibold text-[20px] leading-[28px] tracking-[-0.5px]">{card.title}</h3>
              <div className="border-t-[0.5px] border-[#B4BBCC]/50 my-[16px]"></div>
              <p className="text-[#666666] text-[16px] leading-[24px] tracking-[0px]">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EstimateSection;