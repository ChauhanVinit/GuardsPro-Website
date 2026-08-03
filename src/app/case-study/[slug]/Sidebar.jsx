"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'

const Sidebar = ({ items = [], activeId = "", onNavClick, sidebarCard = {} }) => {
  const containerRef = useRef(null);

  if (!items.length) return null;

  const buttons = Array.isArray(sidebarCard?.buttons)
    ? sidebarCard.buttons
    : [];

  const primaryBtn = buttons[0] || null;
  const secondaryBtn = buttons[1] || null;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const activeEl = container.querySelector(`[data-id="${activeId}"]`);
    if (!activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();

    const offsetLeft = elRect.left - containerRect.left;
    const scrollDelta =
      offsetLeft - (containerRect.width / 2 - elRect.width / 2);

    container.scrollTo({
      left: container.scrollLeft + scrollDelta,
      behavior: "smooth",
    });
  }, [activeId]);

  return (
    <div className="col-span-1 lg:col-span-3">
      <div className="sticky top-28 pt-2 pb-8">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-[2px] h-3 bg-[#1F95FF] rounded-full"></div>
          <h3 className="uppercase text-[16px] leading-[20px] tracking-[1px] font-semibold text-[#0057C2]">
             Case Study Content
          </h3>
        </div>

        <div ref={containerRef} className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible">
          {items.map((item) => (
            <button key={item.id} data-id={item.id} onClick={() => onNavClick(item.id)} className="flex items-center gap-3 text-left whitespace-nowrap text-[18px] leading-[24px] tracking-[-0.5px] font-semibold capitalize">
              <div className={`w-2 h-2 rounded-full ${ activeId === item.id ? "bg-[#0057C2]" : "bg-[#666666]" }`}/>
                <span className={`text-md leading-8 ${ activeId === item.id ? "text-[#0057C2] font-semibold" : "text-[#666666]" }`}>
                  {item.title}
                </span>
            </button>
          ))}
        </div>

        {sidebarCard?.image && (
          <div className="mt-8">
            <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center">
              <Image src={sidebarCard.image} alt="CTA Image" width={400} height={250} className="w-full h-auto rounded-xl"/>
              <div className="w-full mt-4 flex flex-col gap-3">

                <Link href={primaryBtn.link} className="w-full sm:w-auto">
                  <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full !flex !items-center !justify-between px-[17px] py-[14px] rounded-full bg-[#2944CC] text-white font-semibold text-[16px] md:text-[17px] hover:bg-[#1F3399]">
                    <span className="w-full text-left">
                      Sign Up For Free
                    </span>
                  </Button>
                </Link>

                <Link href={secondaryBtn.link} className="w-full sm:w-auto">
                  <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full !flex !items-center !justify-between px-[17px] py-[14px] rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                    <span className="w-full text-left">
                      View Demo
                    </span>
                  </Button>
                </Link>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;