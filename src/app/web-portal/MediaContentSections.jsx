"use client"
import React from 'react'
import Image from 'next/image'
import check from '@/assets/images/check.svg'

const MediaContentSections = ({ items = [] }) => {
  return (
    <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 mx-auto px-0 my-8 lg:my-[80px]">
      {items.map((item, index) => {
        const isReverse = index === 1 || index === 3;
        const bgColors = ['bg-[#FFFFF0]', 'bg-[#F5F7FF]', 'bg-[#F1F9F4]']
        const backgroundClass = bgColors[index % bgColors.length]

        const TextContent = (
          <div className='xl:col-span-4'>
            <h3 className="text-[28px] leading-[36px] lg:text-[32px] lg:leading-[40px] font-semibold text-[#1A1A1A] tracking-[-1px] mb-4 lg:mb-6 xl:mb-8 whitespace-pre-line">
              {item.title}
            </h3>
            <p className="font-normal text-[16px] leading-[28px] lg:text-[18px] lg:leading-[32px] tracking-[0px] text-[#1A1A1A] mb-6 md:mb-8">
              {item.description}
            </p>
            <div className='flex flex-col gap-3 items-start'>
              {item.bulletPoints.map((point, pointIndex) => (
                <div key={pointIndex} className='inline-flex items-center gap-4'>
                  <Image src={check} alt='check' className='w-5 h-5' />
                  <p className="font-semibold text-[16px] leading-[26px] lg:text-[18px] lg:leading-[28px] tracking-[0px] text-[#1A1A1A]">{point}</p>
                </div>
              ))}
            </div>
          </div>
        )

        const ImageContent = (
          <div className='xl:col-span-6'>
            <Image src={item.image} alt={item.title} className="w-full h-auto rounded-2xl" priority/>
          </div>
        )

        return (
          <div key={index} className={`grid grid-cols-1 xl:grid-cols-12 items-center gap-8 xl:gap-[40px] lg:gap-[40px] p-8 lg:p-[70px] rounded-4xl ${backgroundClass} ${index !== items.length - 1 ? 'mb-8 lg:mb-[60px]' : 'mb-0'}`}>
            <div className={`xl:col-span-6 ${isReverse ? 'xl:order-2' : 'xl:order-1'}`}>
              {ImageContent}
            </div>

            <div className={`xl:col-span-6 ${isReverse ? 'xl:order-1' : 'xl:order-2'}`}>
              {TextContent}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MediaContentSections


