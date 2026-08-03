"use client";
import React from "react";
import Image from "next/image";
import Tag from "@/app/utils/Tag";
import Heading from "@/app/utils/Heading";
import Button from "@/app/utils/Button";
import { ArrowRight } from "@/app/data/hugeicons";
import { Tab } from "@headlessui/react";
import { useRouter } from "next/navigation";

import analyticsIcon from "@/assets/images/Analytics-icon.svg";
import LiveTrackingIcon from "@/assets/images/Live-Tracking-Icon.svg";
import MessengerIcon from "@/assets/images/Messenger-Icon.svg";
import SchedulerIcon from "@/assets/images/Scheduler-Icon.svg";
import OnlineReportingIcon from "@/assets/images/Online-Reporting-Icon.svg";
import Tracking from "@/assets/images/Tracking.svg";

import Analyticsdark from "@/assets/images/Analytics-dark.svg";
import OnlineReportingdark from "@/assets/images/Online-Reporting-dark.svg";
import Trackingdark from "@/assets/images/Tracking-dark.svg";
import Schedulerdark from "@/assets/images/Scheduler-dark.svg";
import Messengerdark from "@/assets/images/Messenger-dark.svg";
import LiveTrackingdark from "@/assets/images/Live-Tracking-dark.svg";

import TimeClockUpdate from "@/assets/images/Time-Clock-Img-Update.png";

const featuresData = [
  {
    icon: OnlineReportingIcon,
    activeIcon: OnlineReportingdark,
    title: "Online Reporting",
    heading: `Create Custom Reports And Access Real-Time Operational Insights`,
    description: "Document every aspect of your security operations with fully customizable digital reports. Capture DARs, incidents, pass-downs, photos, signatures, and more — all available in real time. Improve incident response, boost accuracy, and make smarter decisions based on complete, reliable data.",
    videoSrc: "/videos/online-reporting-features.mp4",
    link: "/guard-tour-system/reporting",
  },
  {
    icon: LiveTrackingIcon,
    activeIcon: LiveTrackingdark,
    title: "Live Tracking",
    heading: `Enhance Post Site Visibility With GuardsPro GPS Tracking`,
    description: "Gain complete visibility into field operations with real-time GPS location tracking. GuardsPro lets you monitor guard movements on a live map, verify patrol coverage, and ensure on-site compliance — giving you full situational awareness at every post site.",
    videoSrc: "/videos/gps-tracking-features.mp4",
    link: "/guard-tour-system/tracker",
  },
  {
    icon: SchedulerIcon,
    activeIcon: Schedulerdark,
    title: "Smart Scheduler",
    heading: `Maximize Workforce Flexibility With GuardsPro Schedule Builder`,
    description: "Plan weeks or months ahead with an intuitive scheduler built for growing security teams. Create shifts effortlessly using custom templates, track shift status in real time, manage time-off requests, and keep every guard aligned with a streamlined, conflict-free schedule.",
    videoSrc: "/videos/scheduler-features.mp4",
    link: "/guard-tour-system/scheduler",
  },
  {
    icon: MessengerIcon,
    activeIcon: Messengerdark,
    title: "Messenger",
    heading: `Real-Time Communication For Your Entire Security Team`,
    description: "Enable instant, secure collaboration with GuardsPro Messenger. Share messages, images, videos, and alerts across teams in real time. Maintain crystal-clear communication between guards and admins — all protected with enterprise-grade confidentiality across every device.",
    videoSrc: "/videos/messenger-features.mp4",
    link: "/guard-tour-system/messenger",
  },
  {
    icon: Tracking,
    activeIcon: Trackingdark,
    title: "Time Clock",
    heading: `Track Guard Hours Accurately And Gain Complete Workforce Visibility`,
    description: "Eliminate manual time tracking with a GPS-enabled time clock. Guards clock in and out from assigned sites, ensuring accurate records and real-time attendance. Automatically capture timestamps and locations to reduce time theft, prevent disputes, and streamline payroll.",
    // videoSrc: "/videos/tracking-history-features.mp4",
    image: TimeClockUpdate,
    link: "/guard-tour-system/timeclock",
  },
  {
    icon: analyticsIcon,
    activeIcon: Analyticsdark,
    title: "Analytics",
    heading: `Make Smarter Decisions With GuardsPro Analytics`,
    description: "GuardsPro Analytics turns your operational data into actionable insights. Visualize incident trends, reporting activity, schedules, and invoice performance through intuitive dashboards — helping you detect issues early, and improve overall security efficiency.",
    videoSrc: "/videos/Analytics-New.mp4",
    link: "/guard-tour-system/analytics",
  },
];

const Keyfeatures = () => {
  const router = useRouter();

  return (
    <div className="w-full bg-[#F5FAFF] xl:px-0 px-4 pt-[32px] lg:pt-[80px] pb-8 lg:pb-10 xl:pb-14 2xl:pb-20">
      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto">

        <div className="text-center">
          <p className='flex text-[17px] items-center justify-center gap-3 text-center font-semibold mb-2 text-[#0057C2] text-base 2xl:text-lg  2xl:leading-7 tracking-[-0.5px]'>
            <span className='h-2 w-2  bg-[#1F95FF] rounded-[2.96px] capitalize inline-block'></span>
              Key Features
            <span className='h-2 w-2  bg-[#1F95FF] rounded-[2.96px]  inline-block'></span>
          </p>
          <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">Everything You Need To Run Modern Security Operations</h2>
          <p className="mt-4 text-[#666666] text-[18px] lg:text-[20px]">
            Whether you're managing 20 guards or 20,000, GuardsPro centralizes every operational workflow into one intelligent platform.
          </p>
        </div>

        <Tab.Group>
          <Tab.List className="border border-[#E7E9EE] rounded-2xl xl:px-10 px-4 grid grid-cols-2 gap-4 lg:flex lg:justify-between lg:items-center lg:gap-4 mt-[24px] lg:mt-[60px]">

              {featuresData.map((item, index) => (
              <Tab key={index} className="outline-none">
                {({ selected }) => (
                  <div className="group relative cursor-pointer flex items-center gap-2 lg:flex-col lg:justify-center lg:gap-2 py-3 xl:py-4 px-2 lg:px-0">
                    <Image src={item.icon} alt={item.title} className="w-8 h-8 lg:w-10 lg:h-10 object-contain"/>
                    <p className={`text-[14px] leading-[22px] lg:text-[20.75px] lg:leading-[29.05px] font-semibold text-left lg:text-center whitespace-nowrap transition-colors duration-300 ${
                        selected ? "text-[#2944CC]" : "text-[#1A1A1A] group-hover:text-[#2944CC]"
                      }`}>
                      {item.title}
                    </p>
                    <span className={`hidden lg:block absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] bg-brand rounded-full transition-all duration-300 ${
                        selected ? "w-6" : "w-0 group-hover:w-6"
                      }`}/>
                  </div>
                )}
              </Tab>
            ))}
          </Tab.List>

          <Tab.Panels className="mt-8 p-4 lg:p-10 bg-white border border-[#D0E3FF] rounded-[40px] min-h-[420px]">

            {featuresData.map((item, index) => (
              <Tab.Panel key={index} className="grid grid-cols-1 lg:grid-cols-11 items-center gap-8">
                <div className="lg:col-span-5">
                  <div className="w-full h-full lg:h-[360px]">
                    
                    {item.videoSrc ? (
                      <video key={item.videoSrc} loop autoPlay muted playsInline className="w-full h-full object-contain rounded-2xl bg-transparent">
                        <source src={item.videoSrc} type="video/mp4" />
                      </video>
                    ) : item.image ? (
                      <Image src={item.image} alt={item.title} className="w-full h-full object-contain rounded-2xl bg-transparent"/>
                    ) : null}

                  </div>
                </div>

                <div className="lg:col-span-1"></div>

                <div className="lg:col-span-5">
                  <h3 className="mt-1 lg:mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">{item.heading}</h3>
                  <p className="text-[18px] xl:text-[20px] leading-[30px] xl:leading-[32px] tracking-[0px] text-[#666666] font-normal mt-6 xl:mt-6">
                    {item.description}
                  </p>
                  <div className="mt-8">
                    <Button variant="outline" onClick={() => router.push(item.link)} icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                      <span className="w-full text-left">
                        View Details
                      </span>
                    </Button>
                  </div>
                </div>
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </div>
    </div>
  );
};

export default Keyfeatures;