import React from "react";
import Button from "../../utils/Button";
import { ArrowRight } from "@/app/data/hugeicons";
import IntDashboard from "../../../assets/images/Integration/int-Dashboard.avif";
import Image from "next/image";
import IntBackground from "../../../assets/images/Integration-Background.png";
import { Link } from "lucide-react";

const Hero = () => {
  return (
    <div className="px-4 relative overflow-hidden pt-28 xl:pt-[150px] bg-cover bg-top bg-no-repeat after:absolute after:bottom-0 after:left-0 after:w-full after:h-32" style={{backgroundImage: `url(${IntBackground.src})`,}}>

      <h1 className="text-[28px] lg:text-[40px] xl:text-[56px] font-semibold text-center leading-tight lg:leading-[1.15] tracking-[-1px]">
        Integrate GuardsPro With <br /> The Tools You Love & Use
      </h1>

      <div className="mt-6 lg:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

        <a href="#" className="w-full sm:w-auto">
            <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2944CC] text-white font-semibold text-[16px] md:text-[17px] hover:bg-[#1F3399]">
                <span className="w-full text-left">
                    Request an Integration
                </span>
            </Button>
        </a>

        <a href='https://support.guardspro.com/hc/en-us/requests/new' className="w-full sm:w-auto">
            <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                <span className="w-full text-left">
                    Contact Support
                </span>
            </Button>
        </a>

      </div>

      <div className="mt-12 flex justify-center">
        <Image src={IntDashboard} alt="Integration dashboard" className="w-full"/>
      </div>
    </div>
  );
};

export default Hero;
