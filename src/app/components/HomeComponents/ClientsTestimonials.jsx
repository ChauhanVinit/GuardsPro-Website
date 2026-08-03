"use client";
import React, { useRef, useState, useEffect } from "react";
import Tag from "@/app/utils/Tag";
import Heading from "@/app/utils/Heading";
import forwardslash from '@/assets/images/forward-slash.svg'
import clientA from '@/assets/images/Gary-Munoz-Profile.svg'
import clientB from '@/assets/images/Bernard-Bentley-Profile.svg'
import clientC from '@/assets/images/Edward-Tomlin-Profile.svg'
import clientD from '@/assets/images/Robert-Johnson-Profile.svg'
import clientE from '@/assets/images/Robert-Calhoun-Profile.svg'
import clientF from '@/assets/images/Timothy-Huang-Profile.svg'
import clientG from '@/assets/images/KarentProfile.svg'
import quote from '@/assets/images/quote.svg'
import Image from "next/image";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import '@splidejs/react-splide/css';
import { AngleLeft, AngleRight } from "@/app/data/hugeicons";
const testimonialsData = [

  {
    clientId: 1,
    clientQuote: "GuardsPro has brought structure and clarity to our daily operations. Our teams communicate better, our reports are more consistent, and the overall workflow feels smoother than it ever has.",
    clientImage: clientA,
    clientName: "Gary Munoz",
    clientDesignation: "Snowbird Security",
  },
  {
    clientId: 2,
    clientQuote: "Since adopting GuardsPro, managing multiple locations has become effortless. The real-time tracking and incident documentation have drastically improved our response time and overall accountability.",
    clientImage: clientB,
    clientName: "Bernard Bentley",
    clientDesignation: "Rangitikei Security",
  },
  {
    clientId: 3,
    clientQuote: "The biggest change we’ve seen with GuardsPro is improved coordination. Supervisors are able to monitor activity across sites instantly, and guards feel more supported with streamlined tools.",
    clientImage: clientC,
    clientName: "Edward Tomlin",
    clientDesignation: "Rangitikei Security",
  },
  {
    clientId: 4,
    clientQuote: "GuardsPro has made our operations more reliable and transparent. Automating routine tasks and reports has saved us so much administrative time while increasing service quality for our clients.",
    clientImage: clientD,
    clientName: "Robert Johnson",
    clientDesignation: "Snowbird Security",
  },
  {
    clientId: 5,
    clientQuote: "We were looking for a platform that could modernize our workflow without a complicated learning curve, and GuardsPro delivered exactly that. Our entire team adapted quickly and productivity has noticeably increased.",
    clientImage: clientE,
    clientName: "Robert Calhoun",
    clientDesignation: "Rangitikei Security",
  },
  {
    clientId: 6,
    clientQuote: "The platform has helped us bring consistency and accuracy to every part of our operations. From reporting to scheduling, everything flows seamlessly, making guard management significantly easier.",
    clientImage: clientF,
    clientName: "Timothy Huang",
    clientDesignation: "Rangitikei Security",
  },
  
];

const ClientsTestimonials = () => {
  const splideRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const [perPage, setPerPage] = useState(1);
  const total = testimonialsData.length;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 790px)"); // md breakpoint
    const onChange = (e) => setPerPage(e.matches ? 2 : 1);
    onChange(mq); // set initial value on mount
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  const pad = (n) => (n < 10 ? `0${n}` : `${n}`);

  const startIndex = ((current % total) + total) % total;
  const start = startIndex + 1;

  let display = "";
  if (perPage === 1) {
    display = pad(start);
  } else {
    const end = startIndex + perPage;
    if (end <= total) {
      display = `${pad(start)}-${pad(end)}`;
    } else {
      display = `${pad(start)}-${pad(total)}, ${pad(1)}-${pad(end - total)}`;
    }
  }

  const displayIdIndex = perPage === 1 ? startIndex : (startIndex + 1) % total;
  const displayId = testimonialsData[displayIdIndex].clientId;
  return (
    <div className="w-full bg-[#F4F7FB] lg:px-0 px-4 py-8 lg:py-[80px] lg:pl-[calc((100%-960px)/2)] xl:pl-[calc((100%-1160px)/2)] 2xl:pl-[calc((100%-1240px)/2)]">
      <div className="container mx-auto lg:mx-0 lg:max-w-full xl:px-6">
        <Tag className={"text-[#2944CC]"} title={"Clients  satisfaction"} />
        <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">What Security Companies Say About GuardsPro</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-8 lg:mt-10 xl:mt-[60px]">
          <div className="relative col-span-1 lg:col-span-3">
            <div className="lg:py-4">
              <h3 className="text-[18px] xl:text-[20px] leading-[26px] xl:leading-[28px] tracking-[-0.5px] font-medium text-[#1A1A1A] pb-6 border-b border-[#2F3958]/20">Powering Daily Operations For 50,000+ Guard Shifts Every Month</h3>
              <div className="hidden lg:inline-flex items-end gap-2 lg:mt-8 mt-4">
                <h2 className="text-[36px] xl:text-[48px] leading-[44px] xl:leading-[56px] tracking-[-1px] font-bold text-[#2944CC]">
                  4.9
                </h2>
                <h5 className="text-[16px] leading-[24px] tracking-[-0.5px] font-semibold uppercase text-[#2944CC] relative lg:top-0 -top-3">
                  Review
                </h5>
              </div>
            </div>

            <div className="mt-5 mb-8 lg:mt-10 lg:mb-14 ">
              <p className="hidden sm:block text-[16px] xl:text-[18px] leading-[30px] xl:leading-[32px] tracking-[0px] font-normal text-[#1A1A1A]">Showcases real stories of how GuardsPro improves visibility, accountability, and client satisfaction.</p>
            </div>
           
            <div className="absolute w-full bottom-0 hidden lg:flex items-center justify-between">
              <div className="inline-flex items-center gap-4">

                  <button onClick={() => splideRef.current?.splide?.go('<')}
                    className="group w-12 h-12 rounded-full flex items-center justify-center 
                    border border-[#B4BBCC] cursor-pointer overflow-hidden
                    hover:bg-[#0C2459] transition-all duration-300"
                    aria-label="pagination">
                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <AngleLeft className="absolute text-[#1C1C1C] transition-all duration-300 translate-x-0 opacity-100 group-hover:translate-x-6 group-hover:opacity-0 group-hover:invisible"/>
                    <AngleLeft className="absolute text-white transition-all duration-300 -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"/>
                  </div>
                </button>

                <button onClick={() => splideRef.current?.splide?.go('>')} className="group w-12 h-12 rounded-full flex items-center justify-center 
                  border border-[#B4BBCC] cursor-pointer overflow-hidden
                  hover:bg-[#0C2459] transition-all duration-300"
                  aria-label="pagination">
                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <AngleRight className="absolute text-[#1C1C1C] transition-all duration-300 translate-x-0 opacity-100 group-hover:translate-x-6 group-hover:opacity-0 group-hover:invisible"/>
                    <AngleRight className="absolute text-white transition-all duration-300 -translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"/>
                  </div>
                </button>

              </div>
              <div className="inline-flex items-center gap-2">
                <span className="text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold text-[#262F48]">{displayId < 10 ? `0${displayId}` : displayId}</span>
                <Image src={forwardslash} className="xl:w-4 xl:h-4 2xl:w-5 2xl:h-5" alt="Forward Slash" />
                <span className="text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold text-[#cbcfd7]">{total < 10 ? `0${total}` : total}</span>
              </div>
            </div>

          </div>
          <div className="col-span-1 lg:col-span-9 overflow-hidden">
            <Splide
              aria-label="Testimonials"
              className="testimonial-slider"
              options={{
                type: "loop",
                perMove: 1,
                gap: "24px",
                pagination: false,
                arrows: false,
                drag: true,
                autoWidth: true,

                breakpoints: {
                  790: {
                    autoWidth: false,
                    perPage: 1,
                    gap: "16px",
                  },
                },
              }}
              ref={splideRef}
              onMoved={(_, newIndex) => setCurrent(newIndex)}>
              {testimonialsData.map((item, index) => (
                <SplideSlide key={index} className="!w-[380px] xl:!w-[420px] h-auto flex">
                  <div className="p-4 md:p-6 lg:p-8 xl:p-[50px] rounded-2xl lg:rounded-[40px] bg-white h-full flex flex-col justify-between">
                    
                    <div>
                      <Image src={quote} className="w-11 h-auto" alt="Quote"/>

                      <p className="text-[20px] xl:text-[24px] leading-[28px] xl:leading-[32px] tracking-[-0.5px] font-medium text-[#1A1A1A] mt-2">
                        {item.clientQuote}
                      </p>
                    </div>

                    <div className="mt-8">
                      <div className="w-full max-w-[56px] h-[3px] bg-[#D0D5DD] rounded-r-full" />

                      <div className="mt-6 flex items-center gap-4">
                        {/* <Image src={item.clientImage} className="w-[60px] h-[60px] rounded-full" alt={`Image of ${item.clientName}, ${item.clientDesignation}`}/> */}
                        <div>
                          <h3 className="text-[20px] leading-[30px] font-bold text-[#1A1A1A]">
                            {item.clientName}
                          </h3>

                          <p className="text-[18px] leading-[28px] font-medium text-[#666666]">
                            {item.clientDesignation}
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </SplideSlide>
              ))}
            </Splide>

            <div className="lg:hidden mt-8 flex items-center justify-between">
              
              <div className="inline-flex items-center gap-4">
                <button onClick={() => splideRef.current?.splide?.go("<")} className="w-12 h-12 rounded-full flex items-center justify-center border border-[#B4BBCC] cursor-pointer" aria-label="Previous">
                  <AngleLeft />
                </button>

                <button onClick={() => splideRef.current?.splide?.go(">")} className="w-12 h-12 rounded-full flex items-center justify-center border border-[#B4BBCC] cursor-pointer" aria-label="Next">
                  <AngleRight />
                </button>
              </div>

              <div className="inline-flex items-end gap-2">
                <span className="text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold text-[#262F48]">
                  {displayId < 10 ? `0${displayId}` : displayId}
                </span>

                <Image src={forwardslash} className="w-5 h-5" alt="Forward Slash"/>

                <span className="text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold text-[#cbcfd7]">
                  {total < 10 ? `0${total}` : total}
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientsTestimonials
