"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@headlessui/react";
import Link from "next/link";

const Content = ({ items }) => {
  return (
    <div className="pt-2">
      {items?.map((item) => (
        <section key={item.id} id={item.id} className="mb-24 scroll-mt-28">
          {item.title && (
            <h2 className="text-[32px] leading-[40px] tracking-[-1px] font-semibold text-[#1A1A1A] mb-6 capitalize">
              {item.title}
            </h2>
          )}
          {item.paragraphs && (
            <div className="mb-10">
              {item.paragraphs.map((para, index) => (
                <p key={index} className="text-[18px] leading-[32px] tracking-[0] text-[#333333] mb-5">
                  {para}
                </p>
              ))}
            </div>
          )}

          {item.id === "challenge" && item.visuals && (
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                {item.badge && (
                  <div className="mb-2 px-[4px] py-[12px] text-[12px] leading-[16px] tracking-[0.6px] text-[#EF4444] uppercase font-normal flex items-center justify-center text-center bg-[#FEF2F2] rounded-full w-[170px] mx-auto">
                    {item.badge}
                  </div>
                )}
                {item.visuals?.mainGraphic && (
                  <div className="text-center">
                    <h3 className="text-[24px] leading-[30px] tracking-[0] font-medium text-[#0F172A] mb-6 py-2 px-16 ">
                      {item.visuals.mainGraphic.title}
                    </h3>
                    <Image src={item.visuals.mainGraphic.image} alt="Main Graphic" className="mx-auto"/>
                  </div>
                )}
                {item.visuals?.timeline && (
                  <div className="py-2 px-4 mt-6">
                    <h4 className="text-[12px] leading-[16px] tracking-[1.2px] uppercase text-[#262626] mb-4">
                      {item.visuals.timeline.title}
                    </h4>
                    <Image src={item.visuals.timeline.image} alt="Timeline"/>
                  </div>
                )}
              </div>
              <div>
                {item.title && (
                  <h3 className="text-[28px] leading-[40px] tracking-[0] font-semibold">
                    <span className="block text-[#111827]">
                      The Challenges of
                    </span>
                    <span className="block text-[#2F5BD3]">
                      Traditional Security Operations
                    </span>
                  </h3>
                )}
                {item.visuals?.challange?.description && (
                  <p className="text-[14px] leading-[24px] tracking-[0] text-[#475569] mt-6">
                    {item.visuals.challange.description}
                  </p>
                )}
                {item.visuals?.painPoints && (
                  <div className="grid grid-cols-2 gap-6 mt-8">
                    {item.visuals.painPoints.map((point, index) => (
                      <div key={index} className="flex gap-4 items-start">
                        <Image src={point.icon} alt="icon" width={30} height={30}/>
                        <p className="text-[14px] leading-[20px] tracking-[0] text-[#64748B]">
                          {point.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                {item.visuals?.avatars && (
                  <div className="flex items-center justify-between mt-10">

                    <div className="flex items-center -space-x-3">
                      {item.visuals.avatars.map((avatar, index) => (
                        <Image key={index} src={avatar.image} alt="avatar" width={40} height={40} className="rounded-full border-2 border-white"/>
                      ))}
                      <div className="w-[40px] h-[40px] bg-white text-[12px] leading-[16px] tracking-[0] font-normal text-[#6B7280] rounded-full border-2 border-white flex items-center justify-center">
                        +12
                      </div>
                    </div>

                    <div>
                      <Link href="/guard-tour-system/overview">
                        <Button className="flex items-center justify-center gap-2 px-[20px] py-[12px] w-[232px] h-[48px] bg-[#E5E9F580] text-[16px] leading-[24px] tracking-[0] font-normal text-[#2944CC] rounded-[8px] hover:bg-[#dbe1f0] transition cursor-pointer">
                          <span>Modernize Operations</span>
                          <span className="text-[22px]">→</span>
                        </Button>
                      </Link>
                    </div>

                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= SOLUTION ================= */}
          {item.id === "solution" && item.visuals && (
            <div className="space-y-10">
              <div className="grid lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 bg-white rounded-3xl overflow-hidden">
                  <div className="flex items-center justify-between py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Image src={item.visuals?.mainGraphic?.image} alt="icon" width={24} height={24}/>
                      <h3 className="text-[16px] leading-[24px] tracking-[0] font-medium text-[#0F172A]">
                        {item.visuals?.mainGraphic?.title}
                      </h3>
                    </div>
                    {item.visuals?.mainGraphic?.subtitle && (
                      <span className="text-[10px] leading-[15px] tracking-[0.25px] uppercase font-normal bg-[#F0FDF4] text-[#16A34A] px-[12px] py-[4px] rounded-full">
                        {item.visuals.mainGraphic.subtitle}
                      </span>
                    )}
                  </div>
                  {item.visuals?.operationMapBanner && (
                    <Image src={item.visuals.operationMapBanner.image} alt="map" width={1200} height={500} className="w-full h-[360px] object-cover"/>
                  )}
                  {item.visuals?.featureCards && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-5 px-4 bg-gray-50">
                      {item.visuals.featureCards.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Image src={feature.icon} alt="feature" width={36} height={36} />
                          <p className="text-[14px] leading-[20px] tracking-[0] font-normal text-[#0F172A]">
                            {feature.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="space-y-6">
                  {item.visuals?.dashboardCards?.map((card, index) => (
                    <div key={index} className="bg-[#F7F8FA] rounded-3xl p-5 shadow-sm">
                      {(card.title || card.icon || card.image) && (
                        <div className="flex items-center gap-2 mb-4">
                          {card.icon && (
                            <Image src={card.icon} alt="icon" width={20} height={20} />
                          )}
                          
                          {card.title && (
                            <h4 className="text-[14px] leading-[20px] tracking-[0] font-medium text-[#0F172A]">
                              {card.title}
                            </h4>
                          )}
                        </div>
                      )}
                      {card.type === "schedule" && (
                        <div>
                          <div className="flex justify-between text-[10px] text-[#9CA3AF] mb-2 px-1">
                            {["MON", "TUE", "WED", "THU", "FRI"].map((day) => (
                              <span key={day}>{day}</span>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            {[
                              { time: "8h" },
                              { time: "12h", active: true },
                              { time: "6h" },
                              { time: "8h" },
                              { time: "10h" },
                            ].map((slot, i) => (
                              <div
                                key={i}
                                className={`flex-1 text-center py-4 rounded-xl text-sm font-medium ${
                                  slot.active
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200 text-gray-600"
                                }`}>
                                {slot.time}
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 text-xs text-gray-500 space-y-1">
                            <p>• Morning Shift (06:00 - 14:00)</p>
                            <p>• Pending Approval</p>
                          </div>
                        </div>
                      )}
                      {card.type === "report" && (
                        <div className="bg-white rounded-2xl p-4 border border-gray-200">
                          <div className="flex justify-between items-center mb-2">
                            <p className="text-[10px] text-gray-400">
                              INCIDENT ID #4920
                            </p>
                            <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                              NOW
                            </span>
                          </div>
                          <h5 className="text-sm font-medium text-gray-800 mb-2">
                            Unauthorized Entry Alert
                          </h5>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full mb-3">
                            <div className="w-1/3 h-full bg-blue-600 rounded-full" />
                          </div>
                          <p className="text-xs text-gray-500 italic mb-3">
                            "Visual confirmation of delivery vehicle entering via Gate B without prior log. Investigating..."
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-100 rounded-lg px-3 py-2">
                            {card.subtext}
                          </div>
                        </div>
                      )}
                      {card.type === "file" && (
                        <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-200 rounded-xl px-3 py-2 w-fit">
                          {card.subtext}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {item.visuals?.testimonal && (
                <div className="bg-[#F7F8FA] rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-8">
                  <div className="max-w-3xl">
                    <Image src={item.visuals.testimonal.quote} alt="quote" width={40} height={40} className="mb-4 opacity-40"/>
                    <p className="text-[24px] leading-[32px] tracking-[-0.5px] font-medium text-[#2944CC]">
                      {item.visuals.testimonal.info}
                    </p>
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[16px] leading-[24px] tracking-[0] font-bold text-[#0C2459]">
                        {item.visuals.testimonal.name}
                      </p>
                      <p className="text-[14.4px] leading-[22.4px] tracking-[0] font-medium text-[#344054]">
                        {item.visuals.testimonal.subname}
                      </p>
                    </div>
                    <Image src={item.visuals.testimonal.logo} alt="logo" width={90} height={40} className="object-contain"/>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= RESULTS ================= */}
          {item.id === "results" && item.visuals && (
            <div className="space-y-12">
              {item.visuals?.resultHighlights && (
                <div className="grid md:grid-cols-4 gap-6">
                  {item.visuals.resultHighlights.map((result, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                      <Image src={result.icon} alt={result.title} width={36} height={36} className="mb-4" />
                      <h4 className="text-[16px] leading-[24px] tracking-[0] font-normal text-[#0F172A] mb-2">
                        {result.title}
                      </h4>
                      <p className="text-[12px] leading-[20px] tracking-[0] font-normal text-[#64748B]">
                        {result.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              {item.id === "results" && item.visuals && (
                <div className="grid md:grid-cols-[1fr_365px] gap-6 items-stretch">
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                      <p className="text-[12px] leading-[16px] tracking-[1.2px] font-normal text-[#9CA3AF] uppercase mb-2">
                        Response Time
                      </p>

                      <p className="text-[36px] leading-[40px] tracking-[0] font-normal text-[#1D4ED8]">
                        -40%
                      </p>

                      <div className="flex items-center text-[12px] leading-[16px] tracking-[0px] text-[#16A34A] mt-1 gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-3 h-3 text-[#16A34A]">
                          <path d="M7 7L17 17M17 17H10M17 17V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>

                        <span>Efficiency gain</span>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                        <p className="text-[12px] leading-[16px] tracking-[1.2px] font-normal text-[#9CA3AF] uppercase mb-2">
                          Reporting Accuracy
                        </p>

                        <p className="text-[36px] leading-[40px] tracking-[0] font-normal text-[#1D4ED8]">
                          99.9%
                        </p>

                        <p className="mt-1 flex items-center gap-1 text-[12px] leading-[16px] tracking-[0px] text-[#16A34A]">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                            <path d="M12 19V5M12 5L6 11M12 5L18 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>

                          <span>+15% increase</span>
                        </p>
                      </div>

                      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                        <p className="text-[12px] leading-[16px] tracking-[1.2px] font-normal text-[#9CA3AF] uppercase mb-2">
                          Client Satisfaction
                        </p>

                        <p className="text-[36px] leading-[40px] tracking-[0] font-normal text-[#1D4ED8]">
                          +25%
                        </p>

                        <p className="mt-1 flex items-center gap-1 text-[12px] leading-[16px] tracking-[0px] text-[#16A34A]">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                            <path d="M12 2L14.9 8.6L22 9.3L16.8 13.9L18.3 21L12 17.3L5.7 21L7.2 13.9L2 9.3L9.1 8.6L12 2Z" />
                          </svg>

                          <span>Post-integration</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full max-w-[365px] rounded-[16px] p-8 bg-[#1D4ED8] text-white flex flex-col justify-between min-h-full">
                    <div>
                      <p className="mb-2 text-[12px] leading-[16px] tracking-[1.2px] uppercase text-[#BFDBFE]">
                        Operational Growth
                      </p>

                      <h4 className="mb-3 text-[30px] leading-[36px] tracking-[0px] text-white font-normal">
                        Success Rate Trends
                      </h4>

                      <p className="text-[14px] leading-[22.75px] text-[#DBEAFE]">
                        Continuous growth trajectory over the last 12 months following the
                        GuardEX digital transformation.
                      </p>
                    </div>

                    <div className="mt-10 flex items-center gap-3">
                      <p className="text-[48px] leading-[48px] tracking-[0px] text-white font-normal">
                        +32%
                      </p>

                      <span className="rounded-full bg-[#FFFFFF33] backdrop-blur-[4px] px-3 py-1 text-[10px] leading-[15px] tracking-[0.25px] text-white font-normal uppercase">
                        Annualized
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {item.testimonal && (
            <div className="bg-white rounded-3xl p-10 mt-16">
              <Image src={item.testimonal.quote} alt="quote" width={40} height={40} className="mb-6"/>
              <p className="text-[24px] leading-[32px] tracking-[-0.5px] font-medium text-[#2944CC]">
                {item.testimonal.info}
              </p>
              <div className="flex items-center justify-between mt-8">
                <div>
                  <p className="text-[16px] leading-[24px] tracking-[0] font-bold text-[#0C2459]">
                    {item.testimonal.name}
                  </p>
                  <p className="text-[14.4px] leading-[22.4px] tracking-[0] font-medium text-[#344054]">
                    {item.testimonal.subname}
                  </p>
                </div>
                {item.testimonal.logo && (
                  <Image src={item.testimonal.logo} alt="company" className="w-auto h-auto" />
                )}
              </div>
            </div>
          )}
        </section>
      ))}
    </div>
  );
};

export default Content;