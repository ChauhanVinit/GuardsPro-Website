"use client"
import React from 'react'
import Image from 'next/image'
const ImageContainer = ({ image }) => {
    return (
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px]  mx-auto mb-10 xl:mb-16  2xl:mb-20'>
            <Image src={image} alt='analytics dashboard image' className='w-full max-w-[720px] sm:max-w-[900px] lg:max-w-[1160px] mx-auto' />
        </div>
    )
}

export default ImageContainer