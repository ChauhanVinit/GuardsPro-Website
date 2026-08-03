"use client";
import React from "react";
import Image from "next/image";
import Tuffguard from "../../../assets/images/Tuff-Guard-Logo.png";
import CriticleProtection from "../../../assets/images/Critical-Protection-Logo.png";
import Bufford from "../../../assets/images/Bufford-Logo.png";
import KingSecurity from "../../../assets/images/King-Security.png";
import Security from "../../../assets/images/Security-Logo.png";
import GuardEX from "../../../assets/images/GuardEX-Trusted-Logo.png";
import Protection from "../../../assets/images/Protection-Group-Logo.png";
import PrivateSecurity from "../../../assets/images/PrivateSecurity-Logo.png";
import VIPSecurity from "../../../assets/images/VIP-Security-Service-Logo.png";
import VZ from "../../../assets/images/VZ-Logo.png";

import Heading from "@/app/utils/Heading";
const images = [
  { src: Tuffguard, alt: "Tuff Guard logo" },
  { src: CriticleProtection, alt: "Criticle Protection logo" },
  { src: Bufford, alt: "Bufford logo" },
  { src: KingSecurity, alt: "King Security logo" },
  { src: Security, alt: "Security logo" },
  { src: GuardEX, alt: "GuardEX logo" },
  { src: Protection, alt: "Protection logo" },
  { src: PrivateSecurity, alt: "Private Security logo" },
  { src: VIPSecurity, alt: "VIP Security logo" },
  { src: VZ, alt: "VZ Security logo" },
];
const TrustedBySection = () => {
  return (
    <div>
      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0  mx-auto py-8 lg:py-[80px] px-4 xs:px-0">
        <h3 className="mb-8 xl:mb-10 text-center text-[28px] md:text-[30px] 2xl:text-[32px] leading-[36px] md:leading-[40px] tracking-[-1px] font-semibold text-[#1A1A1A]">
          Large Number of Security Teams Trust GuardsPro To Manage Their Operations
        </h3>
        <div className="relative overflow-hidden w-full mt-[40px]">
          <div className="flex items-center w-max animate-marquee gap-6">
            {[...images, ...images].map((item, index) => (
              <div key={index} className="flex items-center justify-center min-w-[140px]">
                <Image src={item.src} alt={item.alt} title={item.alt} className="h-[60px] w-auto object-contain transition"/>
              </div>
            ))}
          </div>

          <style jsx>{`
            @keyframes marquee {
              0% {
                transform: translateX(0%);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .animate-marquee {
              animation: marquee 40s linear infinite;
            }
          `}</style>
        </div>
      </div >
    </div >
  );
};

export default TrustedBySection;
