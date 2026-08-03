"use client"
import React from 'react'
import Image from 'next/image'
import Heading from '../utils/Heading'
import postSiteKPIs from '../../assets/images/Post Site KPIs.svg'
import IncidentReportsIcon from '../../assets/images/Incident Reports.svg'
import panicButton from '../../assets/images/Panic Button.svg'
import postOrders from '../../assets/images/Post Orders.svg'
import reconciliation from '../../assets/images/Reconciliation.svg'
import Docs from '../../assets/images/Docs.svg'
import UserRoles from '../../assets/images/User Roles.svg'
import Tours from '../../assets/images/Tours.svg'
import Tags from '../../assets/images/Tags.svg'
import Guard from '../../assets/images/Guard.svg'

const AdditionalFeaturesGrid = ({ title, description, items = [] }) => {
  const defaultItems = [
    { icon: postSiteKPIs, title: <><span className='font-bold'>Post Site KPIs</span><br />Track key metrics to measure site performance</> },
    { icon: IncidentReportsIcon, title: <><span className='font-bold'>Idle Alerts</span><br />Detect inactivity and ensure guard alertness</> },
    { icon: panicButton, title: <><span className='font-bold'>Panic Button</span><br />Prioritize safety with one-tap emergency alerts</> },
    { icon: postOrders, title: <><span className='font-bold'>Post Orders</span> <br />Share precise instructions with guards instantly</> },
    { icon: reconciliation, title: <><span className='font-bold'>Reconciliation</span><br />Validate attendance and shift accuracy seamlessly</> },
    { icon: Docs, title: <><span className='font-bold'>Docs & Policies</span><br />Store and share essential company documentation</> },
    { icon: UserRoles, title: <><span className='font-bold'>Custom User Roles</span><br />Assign access levels based on responsibility</> },
    { icon: Tours, title: <><span className='font-bold'>Site Tours</span><br />Monitor patrol routes and verify visits instantly</> },
    { icon: Tags, title: <><span className='font-bold'>QR/NFC/Virtual</span><br />Conduct efficient, verifiable patrols</> },
    { icon: Guard, title: <><span className='font-bold'>Guard Availability</span>Simplify shift planning with real-time availability data</> }
  ]
  const effectiveItems = items && items.length ? items : defaultItems
  return (
    <div className='w-full py-16 md:py-20 lg:py-[120px] bg-[#E7ECF9] relative'>
      <div className='max-w-[1240px] mx-auto relative z-10 px-4 sm:px-6 md:px-8'>
        <Heading title={title} className={'!mt-0 !text-dark text-center'} />
        <p className='mt-6 text-base md:text-xl leading-snug text-gray font-normal max-w-[996px] mx-auto text-center'>{description}</p>
        <div className='mt-10 md:mt-16 lg:mt-20 grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-10 gap-3 md:gap-8'>
          {effectiveItems.map((item, index) => (
            <div key={index} className='sm:col-span-2 col-span-1'>
              <div className='bg-white md:rounded-2xl rounded-xl flex items-center md:gap-6 gap-3 md:py-8 py-4 md:px-4 px-3 flex-col shadow-[0_17px_23px_0_rgba(0,0,0,0.05)] h-full'>
                <Image src={item.icon} alt={item.title} className='md:w-12 w-8 md:h-12 h-8' />
                <h3 className='jakarta-sans md:text-lg text-sm font-normal text-dark leading-[1.3] tracking-[-0.5px] text-center '>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdditionalFeaturesGrid


