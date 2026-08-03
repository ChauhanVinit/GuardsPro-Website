"use client";
import React from 'react'
import Link from 'next/link'

const PolicyNav = ({ navItems, activeId, onItemClick, containerRef }) => {
  return (
    <div ref={containerRef} className="sticky top-24 z-20 max-w-full overflow-x-auto scrollbar-invisible inline-flex items-center border border-[#E6E6E6] rounded-full bg-white p-1 md:gap-1 md:flex md:flex-col md:items-start md:space-y-2 md:border-0 md:rounded-none md:bg-transparent md:px-0">
      {navItems.map((item) => {
        const isActive = (activeId === 'terms' && item.slug === 'terms') || activeId === item.slug
        const href = `/${item.slug}`
        return (
          <Link key={item.slug} data-id={item.slug} href={href} onClick={(e) => onItemClick(e, href)} className={`text-nowrap cursor-pointer flex items-center gap-2 w-auto md:w-full md:mb-0 md:py-2 py-1 md:rounded-lg md:px-3 px-2 rounded-full text-sm md:text-base ${isActive ? 'text-brand md:bg-brand/5 bg-brand/10' : 'text-gray-800 hover:bg-gray-50'}`}>
            {item.label}
          </Link>
        )
      })}
    </div>
  )
}

export default PolicyNav


