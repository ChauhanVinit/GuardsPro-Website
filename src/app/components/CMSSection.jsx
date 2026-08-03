'use client'
import React from 'react'
import Image from 'next/image'
import Tag from '@/app/utils/Tag'
import Heading from '@/app/utils/Heading'
import Link from 'next/link'
import { ArrowRight } from '@/app/data/hugeicons'
import Button from '../utils/Button'
const CMSSection = ({
  tag = 'Tag Text',
  heading = 'Heading',
  paragraphs = ['Lorem Ipsum'],
  imageSrc,
  imageAlt = 'Section image',
  videoSrc,
  videoSrc1,
  containerClassName = '',
  link = '/',
  linkText = 'Learn More',
  inverGrid = false,
  buttons = [],
}) => {
  const hasVideo = Boolean(videoSrc)
  const showImage = Boolean(imageSrc) && !hasVideo
  const showMedia = hasVideo || showImage

  return (
    <div className="w-full bg-[#FDFDFD]">
      <div className={`w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] px-4 mx-auto relative z-20 py-8 lg:py-[80px] ${containerClassName}`}>
        <div className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 xl:gap-16`}>
          {showMedia && (
            <div className={`col-span-12 lg:col-span-6 flex justify-center ${inverGrid ? "order-1 lg:order-2" : "order-1"}`}>
              <div className="w-full">
                {hasVideo ? (
                  <video className="w-full h-auto rounded-[8px]" muted autoPlay loop playsInline>
                    <source src={videoSrc1} type="video/quicktime" />
                    <source src={videoSrc} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <Image src={imageSrc} alt={imageAlt} width={650} height={535} className="w-full h-auto rounded-[8px]" />
                )}
              </div>
            </div>
          )}
          <div className={`${showMedia ? "col-span-12 lg:col-span-6" : "col-span-12"} ${inverGrid ? "order-2 lg:order-1" : "order-2"} max-w-[540px] `}>
            <Tag className={"text-#0057C2"} title={tag} />
            <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold">{heading}</h2>
            {Array.isArray(paragraphs)
              ? paragraphs.map((text, index) => (
                <p key={index} className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[32px] text-[#333333] font-normal mt-6">
                  {text}
                </p>
              ))
              : (
                <p className="text-[16px] lg:text-[18px] leading-[28px] lg:leading-[32px] text-[#333333] font-normal mt-6">
                  {paragraphs}
                </p>
              )}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full">
              {buttons.map((btn, i) => (
                <Link key={i} href={btn.link} className="w-full sm:w-auto">
                  <Button variant={btn.variant === "primary" ? "solid" : "outline"}
                    icon={ArrowRight}
                    iconPosition="right"
                    iconSize="16px"
                    className={
                      btn.variant === "primary"
                        ? "w-full !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2944CC] text-white font-semibold text-[16px] md:text-[17px] hover:bg-[#1F3399]"
                        : "w-full !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]"
                    }>
                    <span className="text-left">{btn.text}</span>
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CMSSection


