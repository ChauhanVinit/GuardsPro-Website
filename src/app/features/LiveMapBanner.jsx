"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '../utils/Heading'

const LiveMapBanner = ({ image, title }) => {
  return (
    <div className='w-full relative'>
      <Image src={image} alt={typeof title === 'string' ? title : 'Live Map'} className='w-full h-auto sm:aspect-auto aspect-5/3 sm:object-contain object-cover object-center' />
      <div className='absolute top-6 md:top-10 left-1/2 -translate-x-1/2 text-center px-4'>
        <Heading title={title} className={'!leading-snug whitespace-pre-line !text-[20px] sm:!text-[24px] md:!text-[32px] lg:!text-[40px]'} />
      </div>
    </div>
  )
}

export default LiveMapBanner


