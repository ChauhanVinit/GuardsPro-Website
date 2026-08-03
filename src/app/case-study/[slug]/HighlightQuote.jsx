"use client";
import React from "react";
import Image from "next/image";

const HighlightQuote = ({ data }) => {
  const { quote, person, quoteIcon } = data;
  return (
    <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto 2xl:py-16 xl:py-12 py-10 grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-10  items-end'>
      <div className='col-span-1  xl:col-span-8'>
        <Image src={quoteIcon} alt='quote' className='w-auto md:h-12 h-8' />
        <p className='mt-4 jakarta-sans text-xl xl:text-2xl 2xl:text-3xl leading-snug font-semibold text-brand tracking-[-1%]'>
          {quote}
        </p>
      </div>
      <div className='col-span-1  xl:col-span-4'>
        <div className='flex items-center gap-3'>
          <Image src={person.avatar} alt='person' className='w-12 h-12' />
          <div>
            <h4 className='jakarta-sans text-base font-bold text-[#344054]'>{person.name}</h4>
            <p className='jakarta-sans text-sm 2xl:text-base font-normal text-[#344054]'>{person.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HighlightQuote;


