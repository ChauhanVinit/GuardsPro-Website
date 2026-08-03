"use client";
import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Home from "@/assets/images/Home.svg";
import postSitIcon from "@/assets/images/Post-Site.svg";
import timeClockIcon from "@/assets/images/Time Clock.svg";
import CompanyStats from "../components/HomeComponents/CompanyStats";
import '@splidejs/react-splide/css';
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import Heading from "../utils/Heading";

gsap.registerPlugin(ScrollTrigger);
const FeatureContent = ({ sectionTitles = [
    'Unified \u003cspan className="text-[#1a1a1a]\u003eApp\u003c/span\u003e\n\u003cbr /\u003e \u003cspan className="text-[#1a1a1a]\u003efor\u003c/span\u003e Faster\n\u003cbr /\u003e \u003cspan className="text-[#1a1a1a]\u003eGuard\u003c/span\u003e Operations\n\u003c',
    'Real-time \u003cspan className="text-[#1a1a1a]\u003eUpdates\u003c/span\u003eand\n\u003cspan className="text-[#1a1a1a]\u003eCommunication\u003c/span\u003e\n\u003c',
    '\u003cspan className="text-[#1a1a1a]\u003eAI-assisted\u003c/span\u003e reporting\n\u003cbr /\u003e and \u003cspan className="text-[#1a1a1a]\u003eAccurate\u003c/span\u003espan className="text-[#1a1a1a]\u003eTime Tracking\u003c/span',
], items = [], heading, desc }) => {
    const sectionRef = useRef(null);
    const textRefs = useRef([]);
    const FeatureData = items.length ? items : [
        {
            title: "Home",
            icon: Home,
            videoPath: '/videos/gwp-home.webm',
            videoPath: '/videos/gwp-home.mov',
        },
        {
            title: "Post Site",
            icon: postSitIcon,
            videoPath: '/videos/gwp-post-site.webm',
            videoPath: '/videos/gwp-post-site.mov',
        },
        {
            title: "Time Clock",
            icon: timeClockIcon,
            videoPath: '/videos/gwp-time-clock.webm',
            videoPath: '/videos/gwp-time-clock.mov',
        },
        {
            title: "Scheduler",
            icon: timeClockIcon,
            videoPath: '/videos/gwp-schedule.webm',
            videoPath: '/videos/gwp-schedule.mov',
        },
        {
            title: "Messenger",
            icon: timeClockIcon,
            videoPath: '/videos/gwp-messenger.webm',
            videoPath: '/videos/gwp-messenger.mov',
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
            <div ref={sectionRef} className="py-10 lg:py-[120px] flex flex-col items-center justify-center relative px-4 xs:px-0 lg:mt-0 mt-10">
                <h2 ref={(el) => (textRefs.current[0] = el)} className="text-xl md:text-2xl  lg:text-4xl xl:text-5xl 2xl:text-[56px] leading-tight  font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] text-center capitalize absolute" dangerouslySetInnerHTML={{ __html: sectionTitles[0] }}/>
                <h2 ref={(el) => (textRefs.current[1] = el)} className="text-xl md:text-2xl  lg:text-4xl xl:text-5xl 2xl:text-[56px] leading-tight font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] text-center capitalize absolute" dangerouslySetInnerHTML={{ __html: sectionTitles[1] }}/>
                <h2 ref={(el) => (textRefs.current[2] = el)} className="text-xl md:text-2xl  lg:text-4xl xl:text-5xl 2xl:text-[56px] leading-tight  font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] text-center capitalize absolute" dangerouslySetInnerHTML={{ __html: sectionTitles[2] }}/>
            </div>

            <CompanyStats />
        </>
    );
};

export default FeatureContent;
