"use client"
import React, { useState } from 'react'
import Image from 'next/image'
import Heading from '../utils/Heading'
import { ArrowDown } from '@/app/data/hugeicons'

const AccordionVideoSection = ({
  title,
  description,
  items = [],
  listOnLeft = true,
  containerBgClass = 'bg-[#FAFAFA]'
}) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [openIndex, setOpenIndex] = useState(0)

  const toggleDesc = (index) => {
    setOpenIndex(openIndex === index ? null : index)
    setActiveIndex(index)
  }

  return (
    <div className={`w-full py-16 md:py-20 lg:py-[120px] ${containerBgClass}`}>
      {title && <Heading title={title} className={'!mt-0  !text-dark text-center'} />}
      {description && (
        <p className='mt-6 text-base md:text-xl !leading-8 text-gray font-normal max-w-[996px] mx-auto text-center'>{description}</p>
      )}

      <div className='mt-10 md:mt-16 lg:mt-20 w-full max-w-[1202px] mx-auto grid grid-cols-1 lg:grid-cols-11 gap-8 lg:gap-7 px-4 sm:px-6 md:px-8'>
        {listOnLeft && (
          <div className='lg:col-span-5'>
            {items.map((item, index) => (
              <div key={index} onClick={() => toggleDesc(index)} className={`bg-white md:p-5 p-4 rounded-2xl md:rounded-3xl  ${index === items.length - 1 ? 'mb-0' : 'md:mb-4 mb-2'} ${openIndex === index ? 'shadow-[0_5px_12px_0_rgba(0,0,0,0.07)]' : ''}`}>
                <div className='flex items-center gap-4 cursor-pointer'>
                  <Image src={item.icon} alt={item.title} className='md:w-12 w-8 md:h-12 h-8' />
                  <h3 className='mr-auto jakarta-sans md:text-xl text-base !leading-[30px] font-bold text-dark'>
                    {item.title}
                  </h3>
                  <span className={`transition-all duration-200 overflow-hidden cubic-bezier(0.4, 0, 0.68, 0.06) ${openIndex === index ? 'rotate-180' : ''}`}>
                    <ArrowDown size='16px' color='#666666' />
                  </span>
                </div>
                <div className={`transition-all duration-300 overflow-hidden ease-[cubic-bezier(0.4,0,0.68,0.06)] ${openIndex === index ? 'max-h-[500px] opacity-100 md:pt-4 pt-0' : 'max-h-0 opacity-0 pt-0'}`}>
                  <p className='mt-3 text-[#666666] text-base font-normal'>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className='lg:col-span-6'>
          {items[activeIndex] && (
            <video key={activeIndex} loop preload='auto' autoPlay muted playsInline className='w-full h-auto rounded-2xl'>
              <source src={items[activeIndex].videoPath} type='video/webm' />
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        {!listOnLeft && (
          <div className='lg:col-span-5'>
            {items.map((item, index) => (
              <div key={index} onClick={() => toggleDesc(index)} className={`bg-white md:p-5 p-4 rounded-2xl md:rounded-3xl  ${index === items.length - 1 ? 'mb-0' : 'md:mb-4 mb-2'} ${openIndex === index ? 'shadow-[0_5px_12px_0_rgba(0,0,0,0.07)]' : ''}`}>
                <div className='flex items-center gap-4 cursor-pointer'>
                  <Image src={item.icon} alt={item.title} className='md:w-12 w-8 md:h-12 h-8' />
                  <h3 className='mr-auto jakarta-sans md:text-xl text-base !leading-[30px] font-bold text-dark'>
                    {item.title}
                  </h3>
                  <span className={`transition-all duration-200 overflow-hidden cubic-bezier(0.4, 0, 0.68, 0.06) ${openIndex === index ? 'rotate-180' : ''}`}>
                    <ArrowDown size='16px' color='#666666' />
                  </span>
                </div>
                <div className={`transition-all duration-300 overflow-hidden ease-[cubic-bezier(0.4,0,0.68,0.06)] ${openIndex === index ? 'max-h-[500px] opacity-100 md:pt-4 pt-0' : 'max-h-0 opacity-0 pt-0'}`}>
                  <p className='mt-3 text-[#666666] text-base font-normal'>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AccordionVideoSection


