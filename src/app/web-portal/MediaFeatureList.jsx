"use client"
import React from 'react'
import check from '@/assets/images/check.svg'
import Image from 'next/image'
const MediaFeatureList = () => {
  const mediaContentData = [
    {
      id: 1,
      title: "Effortless Compliance And Time Tracking With GuardsPro",
      description: "Empower guards to clock in and out of any site with GuardsPro Guard Web Portal. With instant access to time logs and attendance record, they can easily track their work hours. They can also review and acknowledge post orders and company policies to ensure compliance at all times. ",
      bulletPoints: [
        "Allow Guards To Clock In And Out With A Single Click",
        "Access Attendance Records And Time Logs",
        "Review Site Specific Post Orders To Ensure Compliance"
      ],
     videoPath:"/videos/grant-access.webm"
    },
    {
      id: 2,
      title: "Empower Guards With Flexible Shift Management ",
      description: "Encourage guards to utilize Guard Web Portal's advanced scheduling features, allowing them to view shifts, access detailed attendance records and request paid or unpaid time offs. Provide them flexibility to choose and confirm  open shifts and exchange confirmed shifts for a better work-life balance. ",
      bulletPoints: [
        "Enable Guards To Confirm The Shifts Assigned To Them",
        "Share Critical Updates And Operational Instructions Seamlessly",
        "View The Status Of Confirmed Shifts In Real-Time"
      ],
      videoPath:"/videos/viewing-shifts.webm"
    },
    {
      id: 3,
      title: "Streamline Online Reporting And Visitor Management For Guards",
      description: "With portal's report creation and sharing capabilities, security personnel can instantly share incident details to enhance response efficiency. Whereas the Visitor Manager  allows guards to maintain comprehensive access control by creating detailed visitor logs, preventing trespassing incidents. ",
      bulletPoints: [
        "Create And Share  Real-Time Reports Hassle-Free",
        "Add Multimedia Files & Include Notes For Detailed Reports",
        "Edit, Archive, & Flag Visitors While Maintaining Detailed Log"
      ],
        videoPath:"/videos/report-creation.webm"
    },
  ]
  return (
    <div className='w-full max-w-[1240px] mx-auto py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8'>
      {
        mediaContentData.map((item, index) => {
          const isReverse = index === 1 || index === 3;
          const bgColors = ['bg-[#F0F7F9]', 'bg-[#F8F7F1]', 'bg-[#F1F9F4]'];
          const backgroundClass = bgColors[index % bgColors.length];

          const TextContent = (
            <div className='lg:col-span-6'>
              <h3 className='text-[24px] sm:text-[28px] md:text-[32px] !leading-10 font-semibold text-dark tracking-[-1px] mb-6 md:mb-8 whitespace-pre-line'>
                {item.title}
              </h3>
              <p className='font-normal text-base md:text-lg !leading-8 text-dark mb-6 md:mb-8'>
                {item.description}
              </p>
              {item.bulletPoints.map((point, pointIndex) => (
                <div key={pointIndex} className='inline-flex items-center gap-4 mb-4'>
                  <Image src={check} alt='check' className='w-5 h-5' />
                  <p className='font-semibold text-base text-dark'>{point}</p>
                </div>
              ))}
            </div>
          );

          const ImageContent = (
            <div className='lg:col-span-6'>
              <video loop preload="auto" autoPlay muted playsInline className="w-full h-auto rounded-2xl aspect-video">
                  <source src={item.videoPath} type="video/webm" />
                  Your browser does not support the video tag.
                </video>
            </div>
          );

          return (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-[70px] px-4 sm:px-6 md:px-10 lg:px-[70px] py-10 md:py-14 lg:py-20 rounded-4xl ${backgroundClass} ${index !== mediaContentData.length - 1 ? 'mb-10 md:mb-16 lg:mb-20' : 'mb-0'}`}>
              {isReverse ? (
                <>
                  {TextContent}
                  {ImageContent}
                </>
              ) : (
                <>
                  {ImageContent}
                  {TextContent}
                </>
              )}
            </div>
          );
        })
      }
    </div>
  )
}

export default MediaFeatureList