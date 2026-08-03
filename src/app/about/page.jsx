export const metadata = {
  title: "About Us | Security Guard Management Platform | GuardsPro",
  description: "Learn about our mission to transform security workforce management with innovative technology.",
  keywords: [
        "Security guard management system",
        "security guard mobile app",
        "guard tour system",
        "security guard management",
        "guard management software",
        "guard management system",
        "security patrol app",
  ],
  abstract: "Information about the company and its mission.",
};

import React from 'react'
import BannerBg from '../../assets/images/gwpHeroBg.png'
import Image from 'next/image'
import Heading from '../utils/Heading'
import FreeTrial from '../components/HomeComponents/FreeTrial'
import ClientsTestimonials from '../components/HomeComponents/ClientsTestimonials'
import media1 from '@/assets/images/About-Us/aboutMedia1.avif'
import Tag from '../utils/Tag'
import guardsMobileapp from '@/assets/images/About-Us/appMedia1.avif'
import clientMobileapp from '@/assets/images/About-Us/appMedia2.avif'
import intuitiveDesign from '@/assets/images/Intuitive Design.svg'
import hoursSupport from '@/assets/images/24 Hours Support.svg'
import userManagement from '@/assets/images/User Management.svg'
import cloudBased from '@/assets/images/Cloud Based Design.svg'
import MobileApps from './MobileApps'
import CompanyStats from '../components/HomeComponents/CompanyStats';

const insightsData = [
  {
    title: '70K+',
    description: 'Site-Tours Conducted'
  },
  {
    title: '8.5M+',
    description: 'Hourly Reports'
  },
  {
    title: '1.5M',
    description: 'Incidents Reported'
  },
  {
    title: '160K+',
    description: 'Pass-Downs Generated'
  },
]

const solutionsData = [
  {
    title: 'Intuitive Design',
    description: 'GuardsPro\'s intuitive design seamlessly integrates with private patrol businesses, offering simplified security operations for security personnel without any complicated setups.',
    icon: intuitiveDesign,
  },
  {
    title: '24 Hours Support',
    description: 'Our goal is to enhance your experience with our system by ensuring prompt  assistance so feel free to reach out to our dedicated customer support team for any system-related query.',
    icon: hoursSupport,
  },
  {
    title: 'User Management',
    description: 'GuardsPro guard tour system offers multi-tiered user access, customizing privileges for back-office users, and ensuring a personalized experience for every user within the system.',
    icon: userManagement,
  },
  {
    title: 'Cloud Based Design',
    description: 'GuardsPro employs a cloud-based system for seamless global operations. facilitating management across multiple locations ensuring data globalization, cost reduction and enhanced accessibility.',
    icon: cloudBased,
  },
]

const appsData = [
  {
    title: 'Empower Guards To Manage Their Operations On GuardsPro’s Security Guard Mobile App',
    description: 'GuardsPro\'s powerful  security guard mobile app, available on both iOS and Android devices, enables you to transform security operations and enhance on-site performance for your guards. Simply download, register, and start streamlining your security operations in seconds.',
    image: guardsMobileapp,
  },
  {
    title: 'Instill Confidence In Clients About Their Site’s Safety With Client Mobile App’s Features',
    description: 'Always keep your clients in the loop regarding ongoing security operations at their premises and provide reassurance about their site’s safety with GuardsPro’s agile client mobile app, available on both Android and iOS devices. ',
    image: clientMobileapp,
  }
]

const About = () => {
  return (
    <>
      <div className='relative overflow-hidden pt-24 lg:pt-[182px] pb-10 xl:pb-16 2xl:pb-20 after:absolute after:bottom-0 after:translate-y-16 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
        <Image src={BannerBg} className='absolute w-full h-full inset-0 z-10 object-cover object-center' alt='Main Banner' />
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20'>
          <h1 className="text-[36px] md:text-[44px] 2xl:text-[51px] max-[392px]:text-[28px] max-[392px]:leading-[36px] text-[#1A1A1A] font-semibold mb-5 leading-[48px] md:leading-[62px] tracking-[-1px] text-center">The Complete Platform for Security Management</h1>
          <p className="text-center mt-4 lg:mt-6 text-[18px] lg:text-[22px] leading-[24px] lg:leading-[28px] tracking-[-0.5px] font-medium text-[#1A1A1A] max-w-5xl mx-auto">GuardsPro is built to simplify and modernize the way security teams operate. Our platform connects on-site guards, mobile supervisors, and back-office managers in one unified system — making it easier to manage teams, monitor activities, and maintain accountability across every site.</p>
          <div className='mt-6'>
            <CompanyStats />
          </div>
        </div>
      </div>
      <div className='w-full 2xl:max-w/[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20 mt-10 lg:mt-16 mb-10 xl:mb-16 2xl:mb-20'>
        <div className="grid grid-cols-12 gap-[24px] lg:gap-[40px] xl:gap-[56px] 2xl:gap-[72px]">
          <div className='col-span-12 lg:col-span-6'>
            <Image src={media1} alt='media1' className='w-full h-auto' />
          </div>
          <div className='col-span-12 lg:col-span-6 sm:text-center lg:text-left' >
            <Tag title={'Built for the Modern Security Workforce'} />
            <h3 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize">An Intuitive Platform Designed For Security Teams</h3>
            <p className="text-[18px] leading-[32px] tracking-[0%] text-[#1A1A1A] font-normal mt-4 lg:mt-6">Running a security company comes with real-world challenges — from managing guards and clients to maintaining consistent service across multiple sites. GuardsPro was built to address those challenges with a platform designed specifically for the needs of modern security teams.</p>
            <p className="text-[18px] leading-[32px] tracking-[0%] text-[#1A1A1A] font-normal mt-4 lg:mt-6">Created by professionals with real-world industry experience, GuardsPro combines powerful tools with a simple, intuitive interface to help teams operate more efficiently and make smarter decisions.</p>
          </div>
        </div>
      </div>
      <div className="2xl:pb-24 pb-0 lg:pb-8 xl:pb-12 xl:mt-44 relative">
        <div className='absolute top-20 left-0 w-full h-96'></div>
        <div className='w-full 2xl:max-w/[1240px] xl:max-w-[1160px] lg:max-w/[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20'>
          <p className='flex items-center justify-center gap-3 text-center text-[17px] tracking-[-0.5px] font-semibold text-[#0057C2] mb-2 capitalize'>
            <span className='h-2 w-2 bg-[#1F95FF] rounded-[2.96px] inline-block'></span>
              An all-in-one security management solution
            <span className='h-2 w-2 bg-[#1F95FF] rounded-[2.96px] inline-block'></span>
          </p>
          <h3 className="mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">Why Teams Rely On GuardsPro Every Day</h3>
          <div className='grid grid-cols-12 gap-5 mt-12  xl:mt-14 2xl:mt-[76px]'>
            {solutionsData.map((solution, index) => (
              <div key={index} className='col-span-12 md:col-span-6 xl:col-span-3'>
                <div className="bg-[#ffffff] p-4 rounded-[32px] shadow-[0px_11px_20px_0px_#5757570D] gap-6 h-full">
                  <Image src={solution.icon} alt={solution.title} className='w-10 h-10 lg:w-12 lg:h-12 mb-6' />
                  <h5 className="text-[20px] leading-[28px] tracking-[-0.5px] font-semibold text-[#1A1A1A] mb-4">{solution.title}</h5>
                  <p className="text-[16px] leading-[24px] tracking-[0px] text-[#666666] font-normal">{solution.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <MobileApps />
      <ClientsTestimonials />
      <FreeTrial />
    </>
  )
}

export default About