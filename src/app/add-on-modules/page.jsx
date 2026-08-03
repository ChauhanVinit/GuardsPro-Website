"use client"
import React from 'react'
import Hero from '../components/AddOnModules/Hero'
import Image from 'next/image'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import scheduler from '../../assets/images/Schedule.svg'
import payroll from '../../assets/images/add-on-payroll.svg'
import dispatcher from '../../assets/images/add-on-dispatcher.svg'
import vehiclepatrol from '../../assets/images/Vehicle-Profiles.svg'
import invoicer from '../../assets/images/Invoicing Solutions.svg'
import visitormanager from '../../assets/images/add-on-visitor-manager.svg'
import parkingmanager from '../../assets/images/add-on-parking-manager.svg'
import smsengine from '../../assets/images/add-on-sms-engine.svg'
import appStore from '../../assets/images/app-store.png'
import playStore from '../../assets/images/play-store.png'
import mobileAppImgB from "../../assets/images/mobile-app-02.png"
import Link from 'next/link'

const page = () => {
  const modulesData = [
    {
      icon: scheduler,
      title: "Scheduler: Effortless Shift Management",
      desc: "Plan and manage guard shifts in minutes with reusable templates, real-time updates, and attendance tracking. Avoid staffing conflicts and ensure smooth operations.",
      bulletPoints: [
        "Create templates",
        "Check attendance",
        "View shift status",
        "Manage time off"
      ],
      pathName:"/guard-tour-system/scheduler"
    },
    {
      icon: payroll,
      title: "Payroll: Accurate & Automated",
      desc: "Automate payroll calculations for wages, overtime, and bonuses. Reduce errors, save time, and access detailed payroll reports instantly.",
      bulletPoints: [
        "Precise time cards",
        "Reduce errors",
        "Improve accuracy",
        "View past payroll"
      ],
      pathName:"/guard-tour-system/payroll"
    },
    {
      icon: dispatcher,
      title: "Dispatcher: Fast Incident Response",
      desc: "Manage dispatch calls from multiple sites in real time. Assign guards instantly, track locations, and receive live updates for quick, coordinated responses.",
      bulletPoints: [
        "Register and update calls",
        "Track guards in real-time",
        "Receive live updates",
        "Respond more effectively"
      ],
      pathName:"/guard-tour-system/dispatcher"
    },
    {
      icon: vehiclepatrol,
      title: "Vehicle Patrol: Smarter Patrols",
      desc: "Schedule and track vehicle patrols with GPS. Cover multiple sites efficiently, respond faster to incidents, and maintain detailed patrol logs.",
      bulletPoints: [
        "Full operation control",
        "Create custom routes",
        "Track with GPS",
        "Schedule hits on site"
      ],
      pathName:"/guard-tour-system/vehicle-patrol"
    },
    {
      icon: visitormanager,
      title: "Visitor Manager: Secure Site Access",
      desc: "Digitally track visitors and vehicles entering your sites. Create profiles, log entries, and maintain visibility for safer premises and faster emergency response.",
      bulletPoints: [
        "Visitor profiles",
        "Vehicle profiles",
        "Detailed Visitor logs",
        "Data confidentiality"
      ],
      pathName:"/guard-tour-system/visitor-manager"
    },
    {
      icon: invoicer,
      title: "Invoicer: Simplify Billing",
      desc: "Convert estimates into invoices, track payments, and automate billing. Reduce administrative workload while improving client transparency and cash flow.",
      bulletPoints: [
        "Create estimates",
        "Create invoices",
        "Email invoices & estimates",
        "Record payments"
      ],
      pathName:"/guard-tour-system/invoicer"
    },
    {
      icon: parkingmanager,
      title: "Parking Manager: Centralized Control",
      desc: "Manage parking areas, vehicle access, and occupancy. Streamline operations and improve safety for employees and visitors alike.",
      bulletPoints: [
        "Manage parking areas & lots",
        "Add contacts & vehicle",
        "Create incident types",
        "Receive incident reports"
      ],
      pathName:"/guard-tour-system/parking-manager"
    },
    {
      icon: smsengine,
      title: "SMS Engine: Stay Connected",
      desc: "Send real-time notifications to your team. Ensure faster responses, better coordination, and informed decision-making across your security operations.",
      bulletPoints: [
        "Receive instant updates  ",
        "Better decision-making",
        "Simplified operations",
        "Elevated user satisfaction"
      ],
      pathName:"/guard-tour-system/messenger"
    },
  ]
  return (
    <>
      <Hero />
      <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6'>
        {
          modulesData.map((item, idx) => (
            <div key={idx} className='col-span-1 lg:col-span-6 xl:col-span-4 bg-white lg:p-8 p-5 rounded-4xl shadow-[0_3.75px_18px_0_rgba(23,91,219,0.1)]'>
              <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
                <Image src={item.icon} alt={item.title} className='w-14 h-14' />
                <h3 className='2xl:my-5 my-4 xl:text-2xl lg:text-xl text-lg  font-semibold text-dark'>{item.title}</h3>
              </div>
              <p className='font-normal  lg:text-base text-sm text-gray'>{item.desc}</p>
              <ul className='list-disc pl-4 mt-4 2xl:mt-5 flex flex-col gap-2'>
                {
                  item.bulletPoints.map((subItem, subIdx) => (
                    <li key={subIdx} className='font-normal 2xl:text-lg xl:text-base text-sm text-gray'>{subItem}</li>
                  ))
                }
              </ul>
              <Button url={item.pathName} variant='outline' icon={ArrowRight} iconPosition='right' iconSize='16px' className='mt-8 !w-full !h-12 !rounded-sm'>
                Learn More
              </Button>
            </div>
          ))
        }
      </div>
      <div className='w-full 2xl:max-w-[1200px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto bg-gradient-to-r from-[#1F95FF] to-[#004EAE] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 xl:gap-10 2xl:gap-12 lg:rounded-4xl rounded-2xl mt-10 lg:mt-44  xl:mt-[218px] mb-0 sm:mb-10 xl:mb-12 2xl:mb-[60px] pt-8 sm:pt-10 lg:py-0'>
        <div className='col-span-1 lg:col-span-6 px-10 py-8 lg:py-10  xl:py-12  2xl:px-[60px]'>
          <h2 className='text-2xl sm:text-3xl xl:text-4xl 2xl:text-[40px]  2xl:leading-12 font-semibold tracking-[-0.5px] lg:tracking-[-1px] text-white mb-2'>Keep Security Guards Proactive And Productive </h2>
          <p className='text-sm lg:text-base xl:text-lg 2xl:text-xl  font-normal text-white max-w-[481px]'>A trusted app, highly recommended by guards, eliminates the need for multiple equipment on-site.</p>
          <div className='inline-flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 mt-6'>
            <Link href='https://apps.apple.com/us/app/guardspro-security-guard-app/id1238303335?ls=1' target='_blank' ><Image src={appStore} className='w-32 sm:w-[190px] lg:w-[210px] h-auto' alt='App Store' /></Link>
            <Link href='https://play.google.com/store/apps/details?id=com.guardso_new&pli=1' target='_blank' ><Image src={playStore} className='w-32 sm:w-[190px] lg:w-[210px] h-auto' alt='Play Store' /></Link>
          </div>
        </div>
        <div className='col-span-1 lg:col-span-6 relative'>
          <Image src={mobileAppImgB} className='w-full max-w-[520px] lg:max-w-none mx-auto lg:mx-0 relative lg:absolute -bottom-2 lg:-bottom-2' alt='' />
        </div>
      </div>
    </>
  )
}

export default page