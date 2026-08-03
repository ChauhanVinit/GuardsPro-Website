"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/app/utils/Heading";
import Button from "@/app/utils/Button";
import { ArrowRight } from "@/app/data/hugeicons";

import freeTrialImage from "@/assets/images/free-trial-image.png";
import Freetrailright from "@/assets/images/Freetrail-Right.svg";
import Freetrailleft from "@/assets/images/Freetrail-left.svg";

const FreeTrialPage = () => {
  return (
    <main className="w-full px-0 lg:px-4 py-8 lg:py-16 bg-[#ffffff] flex justify-center">
      <section className="w-full max-w-[1240px] px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#1D63C6] to-[#0A4DB3] px-0 py-0 lg:px-14 lg:pb-12">
          <Image src={Freetrailleft} alt="left shape" className="hidden lg:block absolute left-[-4] bottom-0 w-[70px] lg:w-[80px] opacity-90 pointer-events-none"/>
          <Image src={Freetrailright} alt="right shape" className="absolute right-0 top-[-14] w-[50px] lg:w-[70px] opacity-90 pointer-events-none"/>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
            <div className="lg:col-span-5 z-10 px-8 pt-12">
              <h2 className="text-white text-[26px] sm:text-[30px] lg:text-[34px] xl:text-[36px] font-semibold leading-tight max-w-[480px]">Start Your 30 Days Risk Free Trial Now!</h2>
              <p className="text-white/90 text-sm sm:text-base mt-4 max-w-[420px]"> Unleash the full potential of GuardsPro with complete access; cancel anytime. </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Link href="https://app.guardspro.com/register" className="w-full sm:w-auto">
                  <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between !bg-[#FFB82E] hover:!bg-[#FFC85C] !text-[#1A1A1A] px-6 py-3.5 rounded-full font-semibold text-sm lg:text-base">
                    <span className="w-full text-left">
                      Sign Up For Free
                    </span>
                  </Button>
                </Link>

                <Link href="/demo-request" className="w-full sm:w-auto">
                  <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" iconColor="white" className="w-full sm:w-auto !flex !items-center !justify-between !border-white !text-white hover:bg-white/10 px-6 py-3.5 rounded-full text-sm lg:text-base">
                    <span className="w-full text-left">
                      View Demo
                    </span>
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 relative flex justify-end">
              <div className="relative w-full max-w-[720px] mt-8 lg:mt-0 lg:translate-x-6 xl:translate-x-10 lg:-mb-12">
                <Image src={freeTrialImage} alt="Dashboard Preview" className="w-full object-contain" priority/>
              </div>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
};

export default FreeTrialPage;