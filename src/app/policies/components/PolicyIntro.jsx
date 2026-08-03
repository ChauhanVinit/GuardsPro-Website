"use client";
import React from 'react'
import { renderRichText } from './richText'

const PolicyIntro = ({ intro }) => {
  if (!Array.isArray(intro) || intro.length === 0) return null
  return (
    <div className="mt-4 lg:mt-6 space-y-4">
      {intro.map((p, idx) => (
        <p key={idx} className="text-gray-700 leading-7 text-sm lg:text-base">{renderRichText(p)}</p>
      ))}
    </div>
  )
}

export default PolicyIntro


