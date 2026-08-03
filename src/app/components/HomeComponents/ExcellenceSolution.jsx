"use client"
import Heading from '@/app/utils/Heading'
import React from 'react'
import TeamOperationIcon from '../../../assets/images/Team-operation-Icon.svg'
import TeamOperationImg from '../../../assets/images/Landingpage/Team-operation-Img.avif'
import TimeEfficiencyIcon from '../../../assets/images/Time-Efficiency-Icon.svg'
import TimeEfficiencyImg from '../../../assets/images/Landingpage/Time-Efficiency-Img.avif'
import Image from 'next/image'
import check from '@/assets/images/check.svg'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import Link from 'next/link'

const SolutionData = [
  {
    Img: TimeEfficiencyImg,
    Icon: TimeEfficiencyIcon,
    title: 'Maintain Full Visibility Across Every Shift',
    desc: 'Track workforce activity with GPS-verified attendance, live shift status, and accurate records. Enable supervisors to verify coverage, improve accountability, and respond with confidence.',
    bulletPoints: [
      {
        subTitle: 'Accurate Attendance Verification',
        subdesc: 'Digitally verify every clock-in and clock-out with GPS location, timestamps, and shift validation, ensuring reliable workforce records for payroll, compliance, and operational reporting.'
      },
      {
        subTitle: 'Real-Time Operational Visibility',
        subdesc: 'Monitor guard activity, shift progress, and site coverage from a centralized dashboard, allowing supervisors to identify operational gaps and respond proactively.'
      }
    ]
  },
  {
    Img: TeamOperationImg,
    Icon: TeamOperationIcon,
    title: 'Improve Efficiency Through Automation',
    desc: 'Automate repetitive administrative tasks across scheduling, reporting, payroll, and workforce management to reduce manual effort, and keep your teams focused on security.',
    bulletPoints: [
      {
        subTitle: 'Centralized Workforce Coordination',
        subdesc: 'Coordinate schedules, assignments, approvals, and workforce activities through a centralized platform that keeps teams connected and work running smoothly.'
      },
      {
        subTitle: 'Digital Incident & Activity Reporting',
        subdesc: 'Standardize field reporting with digital forms, media attachments, signatures, and real-time updates to deliver faster documentation and greater operational transparency.'
      }
    ]
  },
];

const ExcellenceSolution = () => {
  return (
    <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-8 lg:py-10 xl:py-16 2xl:py-20'>
      <p className='flex items-center justify-center gap-3 text-center font-semibold mb-2 text-[#0057C2] text-[17px] 2xl:leading-7 tracking-[-0.5px] capitalize'>
        <span className='h-2 w-2 bg-[#1F95FF] rounded-[2.96px] inline-block'></span>
        Built for Efficiency
        <span className='h-2 w-2 bg-[#1F95FF] rounded-[2.96px] inline-block'></span>
      </p>
      <h2 className="mt-4 text-[32px] lg:text-[40px] leading-[40px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">
        Operational Control for Modern Security Teams
      </h2>

      {SolutionData.map((item, index) => {
        const isEven = index % 2 === 0;
        return (
          <div key={index} className="mt-8 xl:mt-[80px] grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 xl:gap-x-20 items-center">
            {/* Image Column */}
            <div className={`lg:col-span-6 w-full flex justify-center ${isEven ? 'lg:order-1 order-1' : 'lg:order-2 order-1' }`}>
              <Image src={item.Img} alt={item.title} className="w-full max-w-[570px] h-auto object-contain mx-auto"/>
            </div>

            {/* Text Content Column */}
            <div className={`lg:col-span-6 w-full ${isEven ? 'lg:order-2 order-2' : 'lg:order-1 order-2' }`}>
              <Image src={item.Icon} className="w-12 h-12" alt="icon" />
              <h2 className="text-[28px] lg:text-[32px] xl:text-[34px] font-semibold tracking-[-1px] text-[#1A1A1A] mt-4 mb-4 leading-[1.25]">
                {item.title}
              </h2>
              <p className="text-[16px] xl:text-[18px] leading-[26px] xl:leading-[30px] text-[#475467] font-normal">
                {item.desc}
              </p>

              <div className="flex flex-col gap-6 mt-6 w-full">
                {item.bulletPoints.map((point, pointIndex) => (
                  <div key={pointIndex} className={`flex items-start gap-4 pb-4 w-full ${pointIndex === 0 ? 'border-b border-black/10' : '' }`}>
                    <Image src={check} alt="check" className="w-5 h-5 mt-[4px] flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-[18px] lg:text-[20px] leading-[26px] text-[#1A1A1A] tracking-[-0.5px]">
                        {point.subTitle}
                      </h4>
                      <p className="mt-1 text-sm lg:text-base leading-[22px] lg:leading-[24px] font-normal text-[#475467]">
                        {point.subdesc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-4 lg:mt-6 justify-start">
                <Link href="https://app.guardspro.com/register">
                  <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2F4ED8] text-white font-semibold text-sm lg:text-base hover:bg-[#1F3399]">
                    <span className="w-full text-left">Sign Up For Free</span>
                  </Button>
                </Link>
                <Link href={isEven ? '/guard-tour-system/timeclock' : '/guard-tour-system/reporting'}>
                  <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full border border-[#1D2939] text-[#1D2939] font-semibold text-sm lg:text-base hover:bg-[#0C2459] hover:text-white group">
                    <span className="w-full text-left">View Details</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ExcellenceSolution