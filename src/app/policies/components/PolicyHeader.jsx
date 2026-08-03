"use client";
import React from 'react'

const PolicyHeader = ({ updated, title }) => {
  return (
    <>
      {updated ? (
        <p className="mt-2 font-semibold text-xs md:text-sm text-brand uppercase mb-3">{updated}</p>
      ) : null}
      <h1 className="text-4xl lg:text-[40px] xl:text-[48px] font-bold text-[#0C2459] leading-tight lg:leading-snug">{title || ''}</h1>
    </>
  )
}

export default PolicyHeader


