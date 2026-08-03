'use client'
import { useState, useEffect } from 'react'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { backOfficeSublinks as links } from '@/app/data/navs'
const SubHeader = () => {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <div className={`lg:px-4 px-2 xl:px-0 max-w-screen fixed z-50 transition-all duration-300 ease-in-out w-full ${isScrolled ? 'lg:top-[95px] top-[64px]' : 'lg:top-[75px] top-[62px]'}`}>
      <div className={`relative flex justify-center`}>
        <div className={`p-1.5 sm:p-2 flex flex-nowrap overflow-x-auto scrollbar-invisible items-center justify-start shadow-md shadow-black/10 ${isScrolled ? 'bg-white' : 'bg-[#0A4AB0]'
          } rounded-[50px] transition-all duration-500 ease-in-out`}
          role="tablist" aria-label="Sub navigation">
          {links.map(link => {
            const isActive = pathname === `${link.path}`
            return (
              <Link key={link.path} href={`${link.path}`} className={`jakarta-sans px-2.5 py-1.5 sm:px-3 sm:py-2 lg:px-3.5 lg:py-3 lg:text-sm text-[11px] sm:text-xs text-nowrap leading-snug rounded-full font-bold transition-all duration-300 ease-in-out ${isScrolled ? 'text-dark' : 'text-white'} ${isActive ? `${isScrolled ? 'bg-[#1F95FF] text-white' : 'bg-[#1F95FF]'}` : ''}`} role="tab" aria-selected={isActive}>
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>
    </div>

  )
}

export default SubHeader