"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Content from "./Content";

const CaseStudyClient = ({ sections, sidebarCard }) => {
  const [activeId, setActiveId] = useState(
    sections?.[0]?.id || ""
  );

  const handleScrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;

    const offset = 120;

    const top =
      section.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top,
      behavior: "smooth",
    });

    setActiveId(id);
  };

  useEffect(() => {
    const sectionElements = document.querySelectorAll("section[id]");

    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    sectionElements.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Sidebar items={sections.map(({ id, title }) => ({ id, title }))} activeId={activeId} onNavClick={handleScrollToSection} sidebarCard={sidebarCard}/>
      <div className="col-span-1 lg:col-span-9">
        <Content items={sections} />
      </div>
    </>
  );
};

export default CaseStudyClient;
