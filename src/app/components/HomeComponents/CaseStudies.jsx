"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Heading from "@/app/utils/Heading";
import Tag from "@/app/utils/Tag";
import Button from "@/app/utils/Button";

import CaseStudiesGuardA from "@/assets/images/Landingpage/Case-studies-guard-01.avif";
import CaseStudiesGuardB from "@/assets/images/Landingpage/Case-studies-guard-02.avif";
import CaseStudiesGuardC from "@/assets/images/Landingpage/Case-studies-guard-03.avif";
import CaseStudiesGuardD from "@/assets/images/Landingpage/Case-studies-guard-04.avif";

import company1 from "@/assets/images/logo6-updated.png";
import company2 from "@/assets/images/MN-Logo-updated.png";
import company3 from "@/assets/images/Security-Logo.png";
import company4 from "@/assets/images/Bufford-Logo.png";

import { AngleLeft, AngleRight, ArrowRight } from "@/app/data/hugeicons";
import forwardslash from "@/assets/images/forward-slash.svg";

import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import Link from "next/link";

const testimonialsData = [
  {
    id: 1,
    clientName: "Sofia L.",
    clientDesignation: "Chief Operating Officer",
    clientImage: CaseStudiesGuardA,
    clientQuote: [
      "GuardEX Security is a New Jersey–based security company delivering reliable on-site guard services ...",
    ],
    caseStudyImage: CaseStudiesGuardA,
    companyLogo: company1,
    guardImages: [company1, company2, company4, company3],
    heading:
      "How GuardEX Security Centralized Their Security Operations with GuardsPro",
  },
  {
    id: 2,
    clientName: "Kevin W.",
    clientDesignation: "Operations Director",
    clientImage: CaseStudiesGuardB,
    clientQuote:
      "Midwest Protection Agency Inc. is a security and investigations company based out of United States.",
    caseStudyImage: CaseStudiesGuardB,
    companyLogo: company2,
    guardImages: [company1, company2, company4, company3],
    heading:
      "Midwest Protection Agency’s Approach To Smarter Security Operations",
  },
  {
    id: 3,
    clientName: "Alex R.",
    clientDesignation: "Director of Operations",
    clientImage: CaseStudiesGuardC,
    clientQuote:
      "Snowbird Security is a Maine-based security provider delivering professional guard services for educational....",
    caseStudyImage: CaseStudiesGuardC,
    companyLogo: company4,
    guardImages: [company1, company2, company4, company3],
    heading:
      "How Snowbird Security Streamlined Campus Security Operations with GuardsPro",
  },
  {
    id: 4,
    clientName: "Alex R.",
    clientDesignation: "Director of Operations",
    clientImage: CaseStudiesGuardD,
    clientQuote:
      "Direct Protective Services is an armored transportation and security company operating across multiple states...",
    caseStudyImage: CaseStudiesGuardD,
    companyLogo: company3,
    guardImages: [company1, company2, company4, company3],
    heading:
      "How Direct Protective Services Streamlined Field Operations with GuardsPro",
  },
];

const CaseStudies = () => {
  const mainRef = useRef(null);
  const syncRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const total = testimonialsData.length;

  const handleMove = (_splide, newIndex) => setCurrent(newIndex);
  const handleMoveStart = (_splide, newIndex) => setCurrent(newIndex);

  // Sync the carousels
  useEffect(() => {
    if (mainRef.current && syncRef.current) {
      mainRef.current.splide.sync(syncRef.current.splide);
    }
  }, []);

  return (
    <div className="w-full px-4 xs:px-0 py-8 lg:py-10 xl:py-16 2xl:py-20 bg-[#F4F7FB]">
      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto grid grid-cols-1 lg:grid-cols-10 gap-8 lg:gap-10 xl:gap-0 xl:grid-cols-11">
        <div className="col-span-1 lg:col-span-5">
          <div className="relative flex items-center justify-center rounded-4xl overflow-hidden max-w-[570px] mx-auto">
            <Splide
              aria-label="Case Study Images"
              options={{
                type: "loop",
                perPage: 1,
                perMove: 1,
                pagination: false,
                arrows: false,
                drag: false,
                speed: 600,
                easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                waitForTransition: true,
              }}
              ref={mainRef}
              onMove={handleMoveStart}
              onMoved={handleMove}>
              {testimonialsData.map((item) => (
                <SplideSlide key={item.id} className="relative">
                  <Image src={item.caseStudyImage} alt="Case Study" className="h-full w-full aspect-square" />
                </SplideSlide>
              ))}
            </Splide>
          </div>
        </div>
        <div className="hidden xl:block xl:col-span-1"></div>
        <div className="col-span-1 lg:col-span-5 relative flex flex-col">
          <Splide
            aria-label="Case Study Text"
            options={{
              type: "fade",
              rewind: true,
              perPage: 1,
              perMove: 1,
              pagination: false,
              arrows: false,
              drag: false,
              speed: 600,
              easing: "cubic-bezier(0.25, 1, 0.5, 1)",
              waitForTransition: true,
            }}
            ref={syncRef}>
            {testimonialsData.map((item) => (
              <SplideSlide key={item.id}>
                <Tag title="Case studies" />
                <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">{item.heading}</h2>
                <div className="text-[18px] xl:text-[20px] leading-[28px] xl:leading-[32px] tracking-[0px] font-normal text-[#1A1A1A] max-w-[614px] my-4 xl:mb-8 xl:mt-6">
                  {Array.isArray(item.clientQuote)
                    ? item.clientQuote.map((quote, index) => (
                      <p key={index} className={index > 0 ? "mt-4" : ""}>
                        {quote}
                      </p>
                    ))
                    : <p>{item.clientQuote}</p>
                  }
                </div>

                <div className="pt-6 lg:pt-10 flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-0 justify-between border-t border-[#000000]/10">
                  <Link href="/case-studies">
                    <Button variant="outline" icon={ArrowRight} iconSize="16px" className="!py-3 text-primary hover:text-white hover:bg-[#0C2459]">
                      Read the Full Case Study
                    </Button>
                  </Link>
                </div>

                <div className="mt-6 mb-6 flex">
                  <div className="flex items-center gap-4 overflow-x-auto px-2 sm:px-0">
                    {testimonialsData.map((thumbItem, i) => (
                      <button key={thumbItem.id} type="button"
                        onClick={() => mainRef.current?.splide.go(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            mainRef.current?.splide.go(i);
                          }
                        }}
                        className={`flex-shrink-0 relative rounded-[20px] w-20 h-20 sm:w-24 sm:h-24 p-3
                          flex items-center justify-center border-2 transition-all duration-200 
                          ${i === current
                            ? "border-[#0057C2] bg-white"
                            : "border-transparent bg-transparent"
                          }`}
                        aria-label={`Go to ${thumbItem.heading}`}
                        aria-current={i === current ? "true" : "false"}>
                        <Image src={thumbItem.companyLogo} alt={`${thumbItem.heading} logo`} className="w-[80%] h-[80%] object-contain" />
                      </button>
                    ))}
                  </div>
                </div>
              </SplideSlide>
            ))}
          </Splide>

          <div className="mt-auto flex items-center justify-between">
            <div className="inline-flex items-center gap-2">
              <span className="text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold text-[#262F48]">
                {current + 1 < 10 ? `0${current + 1}` : current + 1}
              </span>
              <Image src={forwardslash} className="w-4 h-4" alt="Slash" />
              <span className="text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold text-[#cbcfd7]">
                {total < 10 ? `0${total}` : total}
              </span>
            </div>

            <div className="inline-flex items-center gap-4">
              <button onClick={() => mainRef.current?.splide.go("-1")} className="group w-12 h-12 rounded-full flex items-center justify-center border border-[#B4BBCC] cursor-pointer overflow-hidden hover:bg-[#0C2459] transition-all duration-300" aria-label="previous">
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <AngleLeft className="absolute text-[#1C1C1C] transition-all duration-300 translate-x-0 opacity-100 group-hover:translate-x-6 group-hover:opacity-0 group-hover:invisible" />
                  <AngleLeft className="absolute text-white transition-all duration-300 -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </button>
              <button onClick={() => mainRef.current?.splide.go("+1")} className="group w-12 h-12 rounded-full flex items-center justify-center border border-[#B4BBCC] cursor-pointer overflow-hidden hover:bg-[#0C2459] transition-all duration-300" aria-label="next">
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <AngleRight className="absolute text-[#1C1C1C] transition-all duration-300 translate-x-0 opacity-100 group-hover:translate-x-6 group-hover:opacity-0 group-hover:invisible" />
                  <AngleRight className="absolute text-white transition-all duration-300 -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;