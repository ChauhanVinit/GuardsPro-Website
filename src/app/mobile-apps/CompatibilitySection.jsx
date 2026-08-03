"use client"
import React, { useRef, useState } from 'react'
import Heading from '../utils/Heading'
import Image from 'next/image'
import IOS from '../../assets/images/IOS.svg'
import android from '../../assets/images/android.svg'
import LightMode from '../../assets/images/Light-Mode.svg'
import DarkMode from '../../assets/images/Dark-Mode.svg'

const CompatibilitySection = ({
    title = 'GuardsPro Client App Is Effortlessly Compatible Across Platforms',
    description = "GuardsPro's Client Mobile App seamlessly functions on both Android and iOS devices, ensuring clients can stay informed anytime, anywhere. Moreover, users can tailor their experience with the option to switch between dark and light modes to suit individual preferences.",
    platforms = [
        { src: "/videos/guard-app-ios.webm", icon: IOS, alt: "IOS", className: "h-[25px] w-auto" },
        { src: "/videos/guard-app-android.webm", icon: android, alt: "Android", className: "h-[22px] w-auto" },
    ],
    modes = [
        { src: "/videos/guard-mobile-app-ios-light-mode.webm", icon: LightMode, alt: "LightMode", className: "h-8 w-auto" },
        { src: "/videos/guard-mobile-app-ios-dark.webm", icon: DarkMode, alt: "DarkMode", className: "h-8 w-auto" },
    ],
    defaultVideo = "/videos/guard-app-ios.webm",
}) => {
    const videoGroups = { platforms, modes }

    const [isActiveVideo, setIsActiveVideo] = useState(defaultVideo)
    const [fade, setFade] = useState(true)
    const videoRef = useRef(null)

    const handleVideoChange = (src) => {
        if (src === isActiveVideo) return
        setFade(false)

        setTimeout(() => {
            setIsActiveVideo(src)

            if (videoRef.current) {
                videoRef.current.pause()
                videoRef.current.src = src
                videoRef.current.load()
                videoRef.current.play()
            }
            setFade(true)
        }, 300)
    }

    return (
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto grid grid-cols-1 lg:grid-cols-10 items-center gap-8 xl:gap-10 2xl:gap-[66px] mb-10 lg:mb-16 xl:mb-20  2xl:mb-[120px]">
            <div className="col-span-1 lg:col-span-5 order-2 lg:order-1">
                <div className={`transition-opacity duration-300 ease-in ${fade ? "opacity-100" : "opacity-0"}`}>
                    <video ref={videoRef} loop preload="auto" muted autoPlay className="w-full aspect-square rounded-2xl">
                        <source src={isActiveVideo} type="video/webm" />
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>

            <div className="col-span-1 lg:col-span-5 order-1 lg:order-2 sm:text-center lg:text-left">
                <h2 className="mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">
                    {title}
                </h2>
                <p className="text-sm xl:text-base 2xl:text-lg leading-[1.75] font-normal text-[#333333] mt-4 sm:mt-6 mb-6 sm:mb-8">
                    {description}
                </p>
                <div className="flex flex-col sm:flex-row items-center sm:justify-center lg:justify-start">
                    <div className="flex items-center">
                        {videoGroups.platforms.map((item) => (
                            <div key={item.alt} onClick={() => handleVideoChange(item.src)} className={`cursor-pointer pb-3 sm:pb-4 relative after:absolute after:bottom-0 after:h-1 after:bg-brand after:rounded-full after:left-1/2 after:-translate-x-1/2 after:transition-all after:ease-in-out after:duration-300  ${isActiveVideo === item.src ? "after:w-4" : "after:w-0"}`}>
                                <Image src={item.icon} alt={item.alt} className={`${item.className} h-5 sm:h-auto w-auto`} />
                            </div>
                        ))}
                    </div>

                    <div className="hidden mx-6 sm:block w-[1px] h-4 bg-dark/10 relative -top-1.5"></div>

                    <div className="flex items-center gap-3 mt-4 sm:mt-0">
                        {videoGroups.modes.map((item) => (
                            <div key={item.alt} onClick={() => handleVideoChange(item.src)} className={`cursor-pointer pb-3 relative after:absolute after:bottom-0 after:h-1 after:bg-brand after:rounded-full  after:left-1/2 after:-translate-x-1/2 after:transition-all after:ease-in-out after:duration-300  ${isActiveVideo === item.src ? "after:w-4" : "after:w-0"}`} >
                                <Image src={item.icon} alt={item.alt} className={`${item.className} h-6 sm:h-8 w-auto`} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CompatibilitySection


