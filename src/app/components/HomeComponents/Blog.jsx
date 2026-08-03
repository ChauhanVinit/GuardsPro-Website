"use client"
import React, { useEffect, useState, useRef } from 'react'
import Image from 'next/image'
import blog1 from "@/assets/images/blog1.png";
import blog2 from "@/assets/images/blog2.png";
import blog3 from "@/assets/images/blog3.png";
import Button from '@/app/utils/Button';
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import forwardslash from "@/assets/images/forward-slash.svg";
import { AngleLeft, AngleRight, ArrowRight } from "@/app/data/hugeicons";
import Link from 'next/link';

const blogData = [
  {
    title: "To leave a sustainable environmental legacy, Konkrid ensures sustainable water resources...",
    image: blog1,
  },
  {
    title: "Collaboration Innovation between Konkrid & Stembayo Universitys ...",
    image: blog2,
  },
  {
    title: "Non- executive Director and Chair designate appointment...",
    image: blog3,
  },
]
const Blog = () => {
  const mainRef = useRef(null);
  const syncRef = useRef(null);
  const [current, setCurrent] = useState(0);
  const total = blogData.length;

  const handleMove = (_splide, newIndex) => {
    setCurrent(newIndex);
  };

  useEffect(() => {
    if (mainRef.current && syncRef.current) {
      mainRef.current.sync(syncRef.current);
    }
  }, []);
  return (
    <div className="relative xs:container xl:max-w-[1240px] mx-auto px-4 xs:px-0 py-8 lg:py-10 xl:py-20">
      <p className='flex items-center justify-center gap-3 text-center font-semibold mb-2 text-brand text-base capitalize leading-[1.5] tracking-[1px]'>
        <span className='h-3 w-3 bg-[#1F95FF] rounded-sm inline-block'></span>
        Blog
        <span className='h-3 w-3 bg-[#1F95FF] rounded-sm inline-block'></span>
      </p>
      <h2 className='text-center text-[32px] !leading-10 xl:text-[40px]  xl:!leading-[1.2] tracking-[-1px] font-semibold text-primary mb-8 lg:mb-10 xl:mb-[60px]'>
        See What The Clients Say About GuardsPro
      </h2>

      <div className="hidden lg:grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12">
        <div className="col-span-1 lg:col-span-7">
          <div className="mb-8 border-l border-line/20">
            <div className='flex items-start'>
              <div className="flex flex-col items-center px-6">
                <strong className='text-5xl xl:text-[56px] text-[#00CCE2] sofia-sans font-bold !leading-none'>16</strong>
                <span className='text-nowrap text-line/60 text-base font-normal'>July 25</span>
              </div>
              <div className='block'>
                <Image src={blogData[0].image} alt={blogData[0].title} className='rounded-3xl w-full h-auto mb-4' />
                <h3 className="text-lg lg:text-xl xl:text-2xl font-semibold text-[#262F48] mb-2">{blogData[0].title}</h3>
              </div>
            </div>
            <Link href='/features'>
              <Button icon={ArrowRight} iconPosition="right" iconSize="16px" className="!py-3 mt-8 lg:mt-36 ml-24">
                View all benefits
              </Button>
            </Link>
          </div>
        </div>
        <div className="col-span-1 lg:col-span-5 ">
          <div className="mb-8 border-l border-line/20">
            <div className='flex items-start'>
              <div className="flex flex-col items-center px-6">
                <strong className='text-5xl xl:text-[56px] text-[#00CCE2] sofia-sans font-bold !leading-none'>16</strong>
                <span className='text-nowrap text-line/60 text-base font-normal'>July 25</span>
              </div>
              <div className='block'>
                <Image src={blogData[1].image} alt={blogData[1].title} className='rounded-3xl w-full h-auto mb-4' />
                <h3 className="text-xl font-semibold text-[#262F48] mb-2">{blogData[1].title}</h3>
              </div>
            </div>
          </div>
          <div className="mb-8 border-l border-line/20">
            <div className='flex items-start'>
              <div className="flex flex-col items-center px-6">
                <strong className='text-5xl xl:text-[56px] text-[#00CCE2] sofia-sans font-bold !leading-none'>16</strong>
                <span className='text-nowrap text-line/60 text-base font-normal'>July 25</span>
              </div>
              <div className='block'>
                <Image src={blogData[2].image} alt={blogData[2].title} className='rounded-3xl w-full h-auto mb-4' />
                <h3 className="text-xl font-semibold text-[#262F48] mb-2">{blogData[2].title}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='lg:hidden '>
        <Splide ref={mainRef} aria-label="Case Study Text"
          options={{
            type: "loop",
            gap: "16px",
            rewind: true,
            perPage: 1,
            perMove: 1,
            pagination: false,
            arrows: false,
            drag: false,
            speed: 600,
            easing: "cubic-bezier(0.25, 1, 0.5, 1)",
            waitForTransition: true,
          }}
          onMoved={handleMove}>
          {blogData.map((item, index) => (
            <SplideSlide key={index}>
              <Image src={item.image} className='w-full h-auto rounded-3xl' alt="" />
              <p className='mt-8 text-lg font-semibold text-dark tracking-[-0.5px]'>{item.title}</p>
            </SplideSlide>
          ))}
        </Splide>
        <div className="mt-8 flex items-center justify-between">
          <div className="inline-flex items-end gap-2">
            <span className="text-xl font-semibold text-[#262F48]">
              {current + 1 < 10 ? `0${current + 1}` : current + 1}
            </span>
            <Image src={forwardslash} className="w-5 h-5" alt="Slash" />
            <span className="text-xl font-semibold text-[#cbcfd7]">
              {total < 10 ? `0${total}` : total}
            </span>
          </div>
          <div className="inline-flex items-center gap-4">
            <button onClick={() => mainRef.current?.go("<")} className="w-12 h-12 rounded-full border border-[#B4BBCC] flex items-center justify-center cursor-pointer" aria-label="pagination">
              <AngleLeft />
            </button>
            <button onClick={() => mainRef.current?.go(">")} className="w-12 h-12 rounded-full border border-[#B4BBCC] flex items-center justify-center cursor-pointer" aria-label="pagination">
              <AngleRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog