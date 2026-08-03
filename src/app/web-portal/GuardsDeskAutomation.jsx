"use client"
import React, { useRef, useState, useEffect } from 'react'
import Heading from '../utils/Heading'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// Import your assets
import visit from '@/assets/images/Visit.svg'
import vehicles from '@/assets/images/Vehicles.svg'
import visitors from '@/assets/images/Visitors.svg'
import breaks from '@/assets/images/Breaks.svg'
import timeCard from '@/assets/images/Time-Card.svg'
import timeLogs from '@/assets/images/Time-Logs.svg'
import hourlyReport from '@/assets/images/Hourly-Report.svg'
import taskReport from '@/assets/images/Task-Report.svg'
import siteTour from '@/assets/images/Site-Tour-Report.svg'
import timeClock from '@/assets/images/Time-Clock.svg'
import attendance from '@/assets/images/Attendance.svg'
import schedule from '@/assets/images/Schedule-02.svg'
import SchedulerImage from '@/assets/images/Scheduler-Image-updated.png'
import ReportsImage from '@/assets/images/Reports-Image-updated.png'
import TimeClockImage from '@/assets/images/TimeClock-Image.png'
import VisitorManagerImage from '@/assets/images/VisitorManager-Image.png'

const GuardsDeskAutomation = ({ items = [], title }) => {
  const mediaRefs = useRef([])
  const contentRefs = useRef([])
  const stickyTrackRef = useRef(null)
  const stickyIndicatorRef = useRef(null)
  const [stickyHeight, setStickyHeight] = useState(0)

  const headingRefs = useRef([])
  const getHeadingRef = (i) => (el) => (headingRefs.current[i] = el)

  gsap.registerPlugin(ScrollTrigger)

  const guardsDeskAutomationData = items.length ? items : [
    {
      id: 1,
      title: "Scheduler",
      description: "Maximize your security team’s productivity by enabling access to the GuardPro’s Guard Web Portal, streamlining task management for them from any location.",
      subFeatures: [
        { icon: schedule, subTitle: 'Schedule' },
        { icon: attendance, subTitle: 'Attendance' },
        { icon: timeClock, subTitle: 'Time Clock' }
      ],
      image: SchedulerImage
    },
    {
      id: 2,
      title: "Reports",
      description: "Maximize your security team’s productivity by enabling access to the GuardPro’s Guard Web Portal, streamlining task management for them from any location.",
      subFeatures: [
        { icon: siteTour, subTitle: 'Site Tour Report' },
        { icon: taskReport, subTitle: 'Task Report' },
        { icon: hourlyReport, subTitle: 'Hourly Report' }
      ],
      image: ReportsImage
    },
    {
      id: 3,
      title: "Time Clock",
      description: "Maximize your security team’s productivity by enabling access to the GuardPro’s Guard Web Portal, streamlining task management for them from any location.",
      subFeatures: [
        { icon: timeLogs, subTitle: 'Time Logs' },
        { icon: timeCard, subTitle: 'Time Card' },
        { icon: breaks, subTitle: 'Breaks' }
      ],
      image: TimeClockImage
    },
    {
      id: 4,
      title: "Visitor Manager",
      description: "Maximize your security team’s productivity by enabling access to the GuardPro’s Guard Web Portal, streamlining task management for them from any location.",
      subFeatures: [
        { icon: visitors, subTitle: 'Visitors' },
        { icon: vehicles, subTitle: 'Vehicles' },
        { icon: visit, subTitle: 'Visit' }
      ],
      image: VisitorManagerImage
    },
  ]

  const getMediaRef = (index) => (el) => (mediaRefs.current[index] = el)
  const getContentRef = (index) => (el) => (contentRefs.current[index] = el)

  const calculateStickyHeight = () => {
    let maxHeight = 0
    mediaRefs.current.forEach(img => {
      if (img?.offsetHeight) maxHeight = Math.max(maxHeight, img.offsetHeight)
    })
    if (maxHeight > 0) {
      setStickyHeight(maxHeight)
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
  }

  useGSAP(() => {
    gsap.set(mediaRefs.current, { zIndex: 0, opacity: 0 })
    if (mediaRefs.current[0]) gsap.set(mediaRefs.current[0], { zIndex: 10, opacity: 1 })

    const setActiveMedia = (index) => {
      gsap.set(mediaRefs.current, { zIndex: 0, opacity: 0 })
      gsap.set(mediaRefs.current[index], { zIndex: 10, opacity: 1 })
    }

    // Create ScrollTriggers for all items
    contentRefs.current.forEach((content, i) => {
      if (i === contentRefs.current.length - 1) return // skip last
      ScrollTrigger.create({
        trigger: contentRefs.current[i + 1],
        start: () => `top top+=${Math.round(window.innerHeight * 0.3 + 20)}`,
        end: () => `bottom top+=${Math.round(window.innerHeight * 0.3 + 20)}`,
        invalidateOnRefresh: true,
        onEnter: () => setActiveMedia(i + 1),
        onLeaveBack: () => setActiveMedia(i)
      })
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, { dependencies: [] })

  useGSAP(() => {
    const indicatorEl = stickyIndicatorRef.current
    const trackEl = stickyTrackRef.current

    if (!indicatorEl || !trackEl) return

    const headings = headingRefs.current
    if (!headings.length) return

    const getPx = (val) => parseFloat(val) || 0
    const baseTopPx = getPx(getComputedStyle(indicatorEl).top)

    const trackRect = trackEl.getBoundingClientRect()

    const positions = headings.map((el) => {
      if (!el) return 0
      const rect = el.getBoundingClientRect()

      // Align to vertical center of heading (better UX)
      const headingCenter = rect.top + rect.height / 2

      return headingCenter - trackRect.top - indicatorEl.offsetHeight / 2
    })

    const maxTravel = trackEl.offsetHeight - indicatorEl.offsetHeight

    const normalizedPositions = positions.map((pos) =>
      Math.min(Math.max(0, pos), maxTravel)
    )

    headings.forEach((heading, i) => {
      ScrollTrigger.create({
        trigger: heading,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          gsap.to(indicatorEl, {
            top: baseTopPx + normalizedPositions[i],
            duration: 0.3,
            ease: "power2.out"
          })
        },
        onEnterBack: () => {
          gsap.to(indicatorEl, {
            top: baseTopPx + normalizedPositions[i],
            duration: 0.3,
            ease: "power2.out"
          })
        }
      })
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, { dependencies: [stickyHeight] })

  useEffect(() => {
    const handleDOMReady = () => setTimeout(calculateStickyHeight, 50)
    const resizeHandler = () => setTimeout(calculateStickyHeight, 100)

    window.addEventListener('resize', resizeHandler)
    window.addEventListener('load', handleDOMReady)
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', handleDOMReady)
    } else handleDOMReady()

    return () => {
      window.removeEventListener('resize', resizeHandler)
      window.removeEventListener('load', handleDOMReady)
      document.removeEventListener('DOMContentLoaded', handleDOMReady)
    }
  }, [])

  return (
    <div id="guards-desk-section" className="relative w-full max-w-[1240px] mx-auto p-8 lg:p-[60px] bg-[#F5FAFF]">
      <h3 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize lg:max-w-[450px] z-20 relative">
        {title}
      </h3>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 2xl:gap-[60px] mt-4 lg:mt-8 xl:mt-12 2xl:mt-14 relative z-20'>
        <div ref={stickyTrackRef} className="absolute hidden lg:block left-0 top-12 h-[calc(100%-50px)] w-[1px] bg-[#CCE4FF] rounded-full">
          <div ref={stickyIndicatorRef} className="absolute left-0 w-[4px] h-10 bg-[#0057C2] rounded-full" style={{ top: '0px' }} />
        </div>
        <div className='lg:col-span-5 relative'>
          {guardsDeskAutomationData.map((item, index) => (
            <div key={item.id} ref={getContentRef(index)} className='relative pl-8 xl:pl-10 2xl:pl-16 lg:py-11 py-6 transition-all'>
              <h3 ref={getHeadingRef(index)} className='text-[24px] xl:text-[28px] 2xl:text-[32px] leading-10 font-semibold tracking-[-1px] text-[#1A1A1A] mb-4 md:mb-6'>{item.title}</h3>
              <p className="text-[16px] leading-[24px] tracking-[0px] text-[#1A1A1A] font-normal mb-4 lg:mb-6 xl:mb-8">{item.description}</p>
              <div className='flex flex-col gap-3 lg:gap-5'>
                {item.subFeatures.map((sub, idx) => (
                  <div key={idx} className='inline-flex items-center gap-6'>
                    <Image src={sub.icon} alt={sub.subTitle} className='w-8 h-8' />
                    <h4 className="text-[18px] leading-[26px] lg:text-[20px] lg:leading-[28px] font-semibold text-[#1A1A1A] tracking-[-0.5px]">{sub.subTitle}</h4>
                  </div>
                ))}
              </div>
              <Image src={item.image} alt="Automation section" className='w-full max-w-[640px] rounded-2xl mt-8 block lg:hidden relative lg:left-0 -left-2' />
            </div>
          ))}
        </div>

        <div className='lg:col-span-7 relative h-full hidden lg:block'>
          <div className='lg:sticky lg:top-[20vh]' style={{ height: stickyHeight > 0 ? `${stickyHeight}px` : 'auto' }}>
            {guardsDeskAutomationData.map((item, index) => (
              <Image key={`media-${item.id}`} ref={getMediaRef(index)} src={item.image} alt="Automation section" className='w-full lg:absolute rounded-2xl transition-all duration-150 ease-in-out' onLoad={() => setTimeout(calculateStickyHeight, 50)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GuardsDeskAutomation




