"use client"
import React from "react";
import Image from "next/image";
import { ArrowRight } from '@/app/data/hugeicons'
import Tag from '../utils/Tag'
import Heading from '../utils/Heading'
import Button from '@/app/utils/Button'
import { useRouter } from "next/navigation";

const FeatureSection = ({
  bgColor = "bg-[#F2F8FF]",
  videoSrc,
  tag,
  heading,
  description,
  buttonText,
  buttonLink,
  cards = [],
  reverse = false,
}) => {
  const router = useRouter();
  return (
    <div className={`w-full ${bgColor} py-16 md:py-20 lg:py-[120px]`}>
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-20">
        <div className={`lg:col-span-6 ${reverse ? "order-1 lg:order-2" : "order-1 lg:order-1"}`}>
          <video loop preload="auto" autoPlay muted playsInline className="w-full h-auto rounded-2xl">
            <source src={videoSrc} type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className={`lg:col-span-6 ${reverse ? "order-2 lg:order-1" : "order-2 lg:order-2"}`}>
          <div className="sm:block flex items-center justify-center">
            {tag && <Tag title={tag} className="inline-flex" />}
          </div>
          {heading && (
            <Heading title={heading} className={"!mt-3 whitespace-pre-line !text-dark sm:text-left text-center"}/>
          )}
          {description && (
            <p className="mt-4 text-base md:text-lg !leading-8 font-normal text-gray sm:text-left text-center">
              {description}
            </p>
          )}
          {buttonText && (
            <div className="mt-6 md:mt-8">
              <Button onClick={() => router.push("/features")} variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-fit" >
                {buttonText}
              </Button>
            </div>
          )}
        </div>
      </div>

      {cards.length > 0 && (
        <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-10 md:mt-16 lg:mt-[120px] gap-6 md:gap-8 ">
          {cards.map((item, index) => (
            <div key={index} className="bg-white p-8 sm:rounded-4xl rounded-2xl shadow-[0_17px_23px_0_rgba(0,0,0,0.05)] sm:block flex flex-col items-center justify-center">
              <Image src={item.icon} alt={item.title} className="w-12 h-12" />
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.5px] pb-4 border-b border-[#B4BBCC] w-full sm:text-left text-center">
                {item.title}
              </h3>
              <p className="pt-4 text-base font-normal text-gray-light w-full sm:text-left text-center">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeatureSection;
