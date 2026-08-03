"use client";
import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import Home from "@/assets/images/Home.svg";
import postSitIcon from "@/assets/images/Post-Site.svg";
import timeClockIcon from "@/assets/images/Time Clock.svg";

import CompanyStats from "../components/HomeComponents/CompanyStats";

import "@splidejs/react-splide/css";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";

import Heading from "../utils/Heading";

gsap.registerPlugin(ScrollTrigger);

const FeatureContent = ({
  sectionTitles = [
    'Efficient <span class="text-[#1a1a1a]">Supervision</span><br /> <span class="text-[#1a1a1a]">From One</span> Mobile Device',
    'Stay On <span class="text-[#1a1a1a]">Top Of <br /></span>Every<span class="text-[#1a1a1a]"> Site Activity</span>',
    'Make <span class="text-[#1a1a1a]">Decisions Faster</span><br /> <span class="text-[#1a1a1a]"> With</span> Real-time Data',
  ],
  items = [], heading, desc }) => {
      const sectionRef = useRef(null);
      const textRefs = useRef([]);
      const FeatureData = items.length ? items : [
          {
              title: "Home",
              icon: Home,
              videoPath: '/videos/gwp-home.webm',
          },
          {
              title: "Post Site",
              icon: postSitIcon,
              videoPath: '/videos/gwp-post-site.webm',
          },
          {
              title: "Time Clock",
              icon: timeClockIcon,
              videoPath: '/videos/gwp-time-clock.webm',
          },
          {
              title: "Scheduler",
              icon: timeClockIcon,
              videoPath: '/videos/gwp-schedule.webm',
          },
          {
              title: "Messenger",
              icon: timeClockIcon,
              videoPath: '/videos/gwp-messenger.webm',
          },
      ];
  
      useGSAP(() => {
          const texts = textRefs.current;
  
          gsap.set(texts, { autoAlpha: 0, scale: 1 });
          gsap.set(texts[0], { autoAlpha: 1 });
  
          ScrollTrigger.create({
              trigger: sectionRef.current,
              start: "top center",
              end: "bottom center",
              scrub: true,
              onUpdate: (self) => {
                  const progress = self.progress;
                  const firstEnd = 0.2;
                  const secondEnd = 0.4;
  
                  if (progress < firstEnd) {
                      gsap.to(texts, { autoAlpha: 0, duration: 0.3 });
                      gsap.to(texts[0], {
                          autoAlpha: 1,
                          scale: gsap.utils.mapRange(0, firstEnd, 1, 1.25, progress),
                          duration: 0.3,
                      });
                  } else if (progress >= firstEnd && progress < secondEnd) {
                      gsap.to(texts, { autoAlpha: 0, duration: 0.3 });
                      gsap.to(texts[1], {
                          autoAlpha: 1,
                          scale: gsap.utils.mapRange(firstEnd, secondEnd, 1.25, 1.5, progress),
                          duration: 0.3,
                      });
                  } else {
                      gsap.to(texts, { autoAlpha: 0, duration: 0.3 });
                      gsap.to(texts[2], {
                          autoAlpha: 1,
                          scale: gsap.utils.mapRange(secondEnd, 1, 1.5, 1.75, progress),
                          duration: 0.3,
                      });
                  }
              },
          });
  
      }, []);
  
      const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <div ref={sectionRef} className="py-20 md:py-20 lg:py-28 xl:py-40 2xl:py-[240px] flex flex-col items-center justify-center relative px-4 xs:px-0 lg:mt-0 mt-10">
        <h2 ref={(el) => (textRefs.current[0] = el)} className="text-xl md:text-2xl  lg:text-4xl xl:text-5xl 2xl:text-[56px] leading-tight  font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] text-center capitalize absolute" dangerouslySetInnerHTML={{ __html: sectionTitles[0] }}/>
        <h2 ref={(el) => (textRefs.current[1] = el)} className="text-xl md:text-2xl  lg:text-4xl xl:text-5xl 2xl:text-[56px] leading-tight font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] text-center capitalize absolute" dangerouslySetInnerHTML={{ __html: sectionTitles[1] }}/>
        <h2 ref={(el) => (textRefs.current[2] = el)} className="text-xl md:text-2xl  lg:text-4xl xl:text-5xl 2xl:text-[56px] leading-tight  font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] text-center capitalize absolute" dangerouslySetInnerHTML={{ __html: sectionTitles[2] }}/>
      </div>

      <CompanyStats />
    </>
  );
};

export default FeatureContent;