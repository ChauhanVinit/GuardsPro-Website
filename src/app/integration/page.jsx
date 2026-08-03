"use client";
import React, { useState, useRef, useEffect } from "react";
import Hero from "./components/Hero";
import Sidebar from "./components/Sidebar";
import FreeTrial from "../components/HomeComponents/FreeTrial";
import Content from "./components/Content";
import { integrationSection as sectionData } from "./data";

const Integration = () => {
  const items = sectionData.map((section, index) => ({
    id: (section.title || "")
        .toLowerCase()
        .replace(/\s+/g, "-") + "-" + index,
    title: section.title,
    integrationSection: section,
  }));

  const [activeId, setActiveId] = useState(items[0]?.id || "");
  const contentRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-120px 0px -60% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, observerOptions);

    items.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [items]);

  const handleScrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const offset = 100;
    const topPosition =
      section.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
      top: topPosition,
      behavior: "smooth",
    });

    setActiveId(sectionId);
  };

  return (
    <>
      <Hero />
      <div className="relative bg-cover bg-center bg-no-repeat lg:pt-[30px] bg-[#F5FAFF]">
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 py-[100px] mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <Sidebar items={items.map(({ title, id }) => ({ title, id }))} activeId={activeId} onNavClick={handleScrollToSection} ctaAssets={sectionData?.[0]?.sidebarAssets}/>

            <div ref={contentRef} className="col-span-1 lg:col-span-9">
              <Content items={items} />
            </div>
          </div>
        </div>
      </div>

      <FreeTrial />
    </>
  );
};

export default Integration;
