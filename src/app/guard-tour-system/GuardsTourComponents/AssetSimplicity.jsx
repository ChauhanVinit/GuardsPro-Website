"use client"
import React from "react"
import Image from "next/image"

import Assign from "@/assets/images/Assign.svg"
import Track from "@/assets/images/Track.svg"
import Maintain from "@/assets/images/Maintain.svg"

const AssetSimplicity = ({ assetSimplicity = {} }) => {

  const iconMap = {
    1: Assign,
    2: Track,
    3: Maintain,
  }

  const items = assetSimplicity?.items || []

  return (
    <section className="w-full bg-[#1E3A8A] py-16">
      <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto px-4 text-center text-white">

        <h2 className="text-2xl md:text-3xl font-semibold mb-12">{assetSimplicity?.title}</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col items-start text-left">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl mb-4">
                <Image src={iconMap[item.id]} alt={item.title} className="w-10 h-10"/>
              </div>
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-white/80 max-w-[280px]">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AssetSimplicity
