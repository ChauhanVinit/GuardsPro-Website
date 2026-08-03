import React from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import defaultImage from '@/assets/images/Corporate-Security-02.png'

export default function CorporateApproach({
    image = defaultImage,
    eyebrow = 'Achieve peak corporate protection',
    heading = 'Corporate Oriented Approach\n To Security Guard Management',
    paragraphs = [
        'GuardsPro stands at the gold standard in devising corporate security solutions. With a nuanced understanding of the ever-evolving security landscape, GuardsPro’s adaptable expertise meets the distinct needs of every corporate environment. ',
        'Implementing a proactive approach that enables you to not only identify potential risks but also enforce security measures beforehand to prevent them, GuardsPro’s arsenal of features strengthens both  offense  and defense of your security.  Empowering you to strategically allocate resources on site, minimize risks and address security issues before they spiral out of hand, you can trust GuardsPro to fortify corporate offices, ensuring business operations can run uninterrupted.',
    ],
}) {
    return (
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-6 px-4 mx-auto py-8 xl:py-16 2xl:py-[80px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10 xl:gap-14 2xl:gap-[78px]'>
            <div className='col-span-1 lg:col-span-6'>
                <Image src={image} alt='Achieve peak corporate protection' className='w-full h-auto rounded-2xl' />
            </div>
            <div className='col-span-1 lg:col-span-6 lg:text-left'>
                <h5 className={`text-[17px] leading-[24px] 2xl:text-lg text-[#0057C2] tracking-[-0.5px] font-semibold relative pl-5 capitalize
                    before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                    before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]`}>
                    {eyebrow}
                </h5>
                <h2 className={`mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize`}>{heading}</h2>
                {paragraphs.map((text, i) => (
                    <p key={i} className="text-sm xl:text-base 2xl:text-lg text-[#333333] font-normal mt-4 xl:mt-6">
                        {text.split('\n').map((line, index) => (
                        <span key={index}>
                            {line}
                            {index !== text.split('\n').length - 1 && <br />}
                        </span>
                        ))}
                    </p>
                    ))}
            </div>
        </div>
    )
}


