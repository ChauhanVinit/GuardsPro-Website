"use client";
import React, { useEffect, useRef } from "react";

const Sidebar = ({ items, activeId, onNavClick }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const activeEl = container.querySelector(`[data-id="${activeId}"]`);
    if (!activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    const offsetLeft = elRect.left - containerRect.left;
    const scrollDelta = offsetLeft - (containerRect.width / 2 - elRect.width / 2);
    container.scrollTo({ left: container.scrollLeft + scrollDelta, behavior: "smooth" });
  }, [activeId]);

  return (
    <div className="col-span-1 lg:col-span-3 xl:col-span-2 lg:relative sticky lg:top-0 md:top-[90px] top-16">
      <div className="md:sticky lg:top-28 z-20">
        <div className="hidden lg:inline-flex items-center gap-2">
          <div className="w-[2px] h-2.5 rounded-full bg-[#1F95FF]"></div>
          <h3 className="uppercase text-base font-semibold leading-5 tracking-[1px] text-[#0057C2]">Categories</h3>
        </div>

        <div ref={containerRef} className="max-w-full overflow-x-auto lg:overflow-x-hidden scrollbar-invisible inline-flex items-center border border-[#E6E6E6] rounded-full bg-white px-2 lg:py-2 py-1 lg:flex lg:flex-col lg:items-start lg:space-y-2 lg:gap-0 lg:border-0 lg:rounded-none lg:bg-transparent lg:px-0 mt-2">
          {items.map((item, idx) => (
            <button key={item.id} data-id={item.id} onClick={() => onNavClick(item.id)} className={`cursor-pointer flex items-center gap-2 w-auto lg:w-full lg:mb-0 lg:px-0 lg:py-2 lg:rounded-none px-1.5 py-0.5 rounded-full ${activeId === item.id ? " text-brand lg:bg-transparent" : "text-gray-light"}`}>
              <div className={`hidden lg:block min-w-[4px] h-[4px] rounded-full ${activeId === item.id ? "bg-[#2944CC]" : "bg-[#E6E6E6]"}`}></div>
              <h4 className={`whitespace-nowrap capitalize text-[18px] leading-[24px] tracking-[-0.5px] font-semibold ${activeId === item.id ? "text-[#0057C2]" : "text-[#666666]"}`}>
                {item.title}
              </h4>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;


