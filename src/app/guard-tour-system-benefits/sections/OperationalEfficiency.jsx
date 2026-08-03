"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import optimizesPatrol from '@/assets/images/optimizes-patrol.svg'
import keepingYouOrganized from '@/assets/images/keeping-you-organized.svg'
import empowersGuards from '@/assets/images/empowers-guards.svg'
import taskDirections from '@/assets/images/task-directions.svg'
import backOfficeUsers from '@/assets/images/back-office-users.svg'
import effectiveManagement from '@/assets/images/effective-management.svg'

const OperationalEfficiency = () => {
  const benefitsData = [
    {
      videoPath: "/videos/streamline-security-operations.webm",
      icon: optimizesPatrol,
      title: "Streamline Security Operations",
      desc: "GuardsPro automates scheduling, incident reporting, and post site management. It centralizes communication across your back-office users, supervisors, and guards—enhancing responsiveness, and overall efficiency through real-time insights and intelligent alerts.",
      className: 'lg:col-span-5 px-4 py-6'
    },
    {
      videoPath: "/videos/stay-organized.webm",
      icon: keepingYouOrganized,
      title: "Stay Organized",
      desc: "GuardsPro excels in keeping you organized by centralizing critical data and streamlining its access, providing a unified platform for convenience in security management.",
      className: 'lg:col-span-3 p-4'
    },
    {
      videoPath: "/videos/simplify-reporting.webm",
      icon: empowersGuards,
      title: "Simplify Reporting",
      desc: "Enable guards to submit, edit, and auto-save reports directly from the mobile app. With the latest AI Assist feature, reports are instantly improved for clarity and accuracy. Capture incidents, site tours, and visitor logs in minutes.",
      className: 'lg:col-span-3 p-4'
    },
    {
      videoPath: "/videos/reduced-liability.webm",
      icon: taskDirections,
      title: "Reduced Liability",
      desc: "Provide guards with accurate post orders, tasks, and company policies that require acknowledgment before access. This minimizes errors, enforces compliance, and reduces liability risks through built-in reminders and digital confirmations.",
      className: 'lg:col-span-3 p-4'
    },
    {
      videoPath: "/videos/collaborate-easier.webm",
      icon: backOfficeUsers,
      title: "Collaborate Easier",
      desc: "Empower your back-office users with custom role-based access. Assign responsibilities, manage permissions, and allow teams to handle specific clients, reports, or schedules while maintaining complete administrative control.",
      className: 'lg:col-span-3 p-4'
    },
    {
      videoPath: "/videos/incident-management.webm",
      icon: effectiveManagement,
      title: "Incident Management",
      desc: "The GuardsPro incident management system enables faster reporting, visual tracking, and data-driven analysis. Guards can attach photos, videos, and notes, while admins receive instant alerts and flagged incidents for quicker resolution and prevention of recurring issues.",
      className: 'lg:col-span-5 px-4 py-6'
    }
  ]

  return (
    <div className='mt-20 md:mt-28 lg:mt-40 mb-12 md:mb-16 lg:mb-20 w-full'>
      <div className='w-full max-w-[1240px] mx-auto px-4 sm:px-6 md:px-8'>
        <Heading title={'Achieve Peak Operational Efficiency With GuardsPro'} className={'!mt-0 !text-center'} />
        <p className='mt-4 text-center text-base md:text-xl !leading-8 text-gray font-normal max-w-[896px] mx-auto'>With GuardsPro’s real-time guard tour reporting, gain actionable insights to optimize team performance and implement stronger, data-driven security strategies.</p>
        <div className='mt-10 md:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-11 gap-5'>
          {
            benefitsData.map((item, idx) => (
              <div key={idx} className={`${item.className} bg-[#F7F8FA] rounded-3xl`}>
                <div className="bg-white rounded-2xl overflow-hidden">
                  <video loop preload="auto" autoPlay muted playsInline className="w-full h-auto rounded-xl block bg-[#F7F8FA]">
                    <source src={item.videoPath} type="video/webm" />
                    Your browser does not support the video tag.
                  </video>
                </div>

                <div className='mt-3 flex items-center gap-4'>
                  <Image src={item.icon} alt={item.title} className='w-12 h-12'/>
                  <h3 className='text-base tracking-[-0.5px] font-semibold text-dark'>
                    {item.title}
                  </h3>
                </div>

                <p className='mt-2 text-base font-normal text-gray'>
                  {item.desc}
                </p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default OperationalEfficiency


