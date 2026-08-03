"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight, ChevronDown } from "lucide-react";

const SimplifyInvoicing = ({ simplifyInvoicing }) => {
  const { title, description, tabs = [], previewImage } = simplifyInvoicing || {};

  const [activeTab, setActiveTab] = useState(tabs[0]?.id || null);

  const toggleTab = (id) => {
    setActiveTab((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full py-8 lg:py-20 bg-[#F7FBFF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mx-auto mb-14">
          <h2 className="text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] text-[#1A1A1A] tracking-[-1px] font-semibold">
            {title}
          </h2>
          <p className="mt-4 text-[16px] lg:text-[18px] leading-[28px] lg:leading-[32px] text-[#333333] tracking-[0] lg:w-[738px] mx-auto">
            {description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-4">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <div key={tab.id} className={`rounded-xl transition-all duration-300 overflow-hidden
                  ${
                    isActive
                      ? "bg-white shadow-[0px_8px_15px_0px_#00000008]"
                      : "bg-white shadow-[0px_8px_15px_0px_#00000008]"
                  }`}>

                  <div onClick={() => toggleTab(tab.id)} className="cursor-pointer flex items-center justify-between p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 flex items-center justify-center">
                        <Image src={tab.icon} alt={tab.title} width={32} height={32}/>
                      </div>

                      <h4 className="text-[20px] leading-[28px] text-[#1A1A1A] tracking-[-0.5px] font-semibold">
                        {tab.title}
                      </h4>
                    </div>

                    {isActive ? (
                     <ChevronDown size={18} />
                    ) : (
                      <ChevronRight size={18} />
                    )}
                  </div>

                  <div
                    className={`transition-all duration-300 ease-in-out ${ isActive ? "max-h-40 opacity-100" : "max-h-0 opacity-0" } overflow-hidden`}>
                    <p className="px-5 pb-5 text-[#666666] text-[16px] leading-[24px] tracking-[0px]">
                      {tab.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative w-full flex justify-center">
            {previewImage && (
              <Image src={previewImage} alt="Invoice Preview" width={600} height={400} className="w-full max-w-lg rounded-xl shadow-lg"/>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimplifyInvoicing;