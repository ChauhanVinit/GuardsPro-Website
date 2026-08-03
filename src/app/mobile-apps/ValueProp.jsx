"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

import mobileAppImgB from "@/assets/images/mobile-app-02-update.avif";
import Button from '../utils/Button'
import AppStoreUpdatedIcon from '../../assets/images/Appstore-Updated-Icon.svg'
import PlayStoreUpdatedIcon from '../../assets/images/Playstore-Updated-Icon.svg'
import PlayStoreUpdatedhoverIcon from '../../assets/images/Playstore-Updated-Hover-Icon.svg'

import Freetrailright from "@/assets/images/Freetrail-Right.svg";
import Freetrailleft from "@/assets/images/Freetrail-left.svg";

const ValueProp = ({
  title = "Keep Security Guards Proactive And Productive",
  description = "A trusted app, highly recommended by guards, eliminates the need for multiple equipment on-site.",
  appStoreUrl = "https://apps.apple.com/us/app/guardspro-security-guard-app/id1238303335?ls=1",
  playStoreUrl = "https://play.google.com/store/apps/details?id=com.guardso_new&pli=1",
  image = mobileAppImgB,
}) => {
  return (
    <section className="w-full px-4 py-8 lg:py-16 bg-[#ffffff] flex justify-center">
      <div className="w-full max-w-[1240px] px-2 lg:px-4">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#1D63C6] to-[#0A4DB3] px-2 sm:px-10 lg:px-14 py-0 lg:pb-12">
          <Image src={Freetrailleft} alt="left shape" className="absolute left-[-4px] bottom-0 w-[70px] lg:w-[80px] opacity-90 pointer-events-none"/>
          <Image src={Freetrailright} alt="right shape" className="absolute right-0 top-[-14px] w-[50px] lg:w-[70px] opacity-90 pointer-events-none"/>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-5 z-10 px-4 sm:px-3 lg:px-4 pt-10 lg:pt-12">
              <h2 className="text-white text-[24px] sm:text-[28px] lg:text-[32px] xl:text-[34px] font-semibold leading-tight">
                {title}
              </h2>
              <p className="text-white/90 text-sm sm:text-base mt-4 max-w-[420px]">
                {description}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link href={appStoreUrl} target="_blank" className="w-full sm:w-auto">
                  <div className="relative w-full sm:w-[180px] lg:w-[200px] group">
                    <Button className="w-full !bg-[#FFFFFF] border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] transition-all duration-300 hover:!bg-[#2944CC] group">
                      <Image 
                        src={AppStoreUpdatedIcon} 
                        alt="App Store" 
                        className="transition-all duration-300 group-hover:brightness-0 group-hover:invert"
                      />
                    </Button>
                  </div>
                </Link>

                <Link href={playStoreUrl} target="_blank" className="w-full sm:w-auto">
                  <div className="relative w-full sm:w-[180px] lg:w-[200px] group">
                    <Button className="w-full group !bg-[#FFFFFF] border border-[#98A2B3] px-[30px] py-[13px] rounded-[100px] gap-[10px] transition-all duration-300 hover:!bg-[#2944CC]">
                      <Image 
                        src={PlayStoreUpdatedIcon} 
                        alt="Play Store" 
                        className="block group-hover:hidden"
                      />
                      <Image 
                        src={PlayStoreUpdatedhoverIcon} 
                        alt="Play Store Hover" 
                        className="hidden group-hover:block"
                      />
                    </Button>
                  </div>
                </Link>

              </div>
            </div>

            <div className="lg:col-span-7 relative flex justify-end">
              <div className="relative w-full max-w-[720px] mt-8 lg:mt-0 lg:translate-x-6 xl:translate-x-10 lg:-mb-17">
                <Image src={image} alt="Mobile App Preview" className="w-full object-contain" priority/>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;