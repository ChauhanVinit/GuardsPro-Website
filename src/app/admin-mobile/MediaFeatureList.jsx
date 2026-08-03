"use client"
import React from 'react'
import check from '@/assets/images/check.svg'
import Image from 'next/image'
const MediaFeatureList = ({ items = [] }) => {
  const mediaContentData = items
  return (
    <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-10 xl:py-16 2xl:py-20'>
      {
        mediaContentData.map((item, index) => {
          const isReverse = index === 1 || index === 3;
          const bgColors = ['bg-[#FFFFF5]', 'bg-[#EEF1FC]', 'bg-[#EDFDF3]', 'bg-[#FFF8F5]'];
          const backgroundClass = bgColors[index % bgColors.length];

          const TextContent = (
            <div className='col-span-12 lg:col-span-6'>
              <h3 className='text-2xl xl:text-[28px] 2xl:text-[32px] !leading-8 xl:!leading-9 2xl:!leading-10 font-semibold text-dark tracking-[-0.5px] lg:tracking-[-1px] mb-4 sm:mb-6 lg:mb-8 lg:whitespace-pre-line'>
                {item.title}
              </h3>
              <p className='font-normal text-sm xl:text-base 2xl:text-lg xl:!leading-7 2xl:!leading-8 text-dark mb-6 lg:mb-8'>
                {item.description}
              </p>
              {item.bulletPoints.map((point, pointIndex) => (
                <div key={pointIndex} className='inline-flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4'>
                  <Image src={check} alt='check' className='w-4 h-4 sm:w-5 sm:h-5 mt-1 sm:mt-0' />
                  <p className='font-semibold text-sm 2xl:text-base text-dark'>{point}</p>
                </div>
              ))}
            </div>
          );

          const ImageContent = (
            <div className='col-span-12 lg:col-span-6'>
                <Image src={item.image} alt={item.title} className='w-full max-w-[640px] lg:max-w-none mx-auto lg:mx-0 h-auto' />
            </div>
          );

          return (
            <div key={index} className={`grid grid-cols-12 gap-0 sm:gap-10 items-center px-4 sm:px-10 xl:px-16 2xl:px-[70px] py-10 xl:py-16 2xl:py-20 rounded-4xl ${backgroundClass} ${index !== mediaContentData.length - 1 ? 'mb-10 xl:mb-16 2xl:mb-20' : 'mb-0'}`}>
              <div className={`col-span-12 lg:col-span-6 ${isReverse ? 'lg:order-2' : 'lg:order-1'}`}>
                {TextContent}
              </div>

              <div className={`col-span-12 lg:col-span-6 ${isReverse ? 'lg:order-1' : 'lg:order-2'}`}>
                {ImageContent}
              </div>
            </div>
          );
        })
      }
    </div>
  )
}

export default MediaFeatureList