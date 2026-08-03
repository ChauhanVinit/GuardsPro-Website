import React from 'react'
import FeaturedImg from "../../assets/images/featured-img.png"
import midwestprotection from "../../assets/images/midwest protection.png"
import Image from 'next/image'
import Button from '../utils/Button'
import { ArrowRight } from '../data/hugeicons'
const FeturedCustomer = () => {
    return (
        <>
            <section className="w-full py-10 xl:py-16 2xl:py-20 bg-white">
                <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto flex justify-center items-center">
                    <div className="w-full bg-[#EDF3FF] border border-[#1F95FF] rounded-2xl shadow-[3.75px_11px_18px_rgba(23,91,219,0.1)] p-6 xl:p-8 2xl:p-10">
                        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-center">
                            <div className="col-span-12 lg:col-span-6">
                                <Image src={FeaturedImg} alt="Featured customer story" className="w-full h-full object-cover rounded-xl"/>
                            </div>
                            <div className="col-span-12 lg:col-span-6 flex flex-col justify-between gap-4">
                                <div className="flex items-center gap-3 lg:gap-5">
                                    <Image src={midwestprotection} alt="dot" className='w-11' />
                                    <span className="text-lg lg:text-xl xl:text-2xl font-semibold text-[#1D2939]">
                                        MIDWEST PROTECTION
                                    </span>
                                </div>
                                <h2 className="font-semibold text-[22px] lg:text-[28px] xl:text-[32px] leading-[30px] lg:leading-10  text-dark tracking-[-1px]">
                                    Midwest Protection Agencsy Inc. is a security and investigations company based out of United States.
                                </h2>
                                <p className="text-base lg:text-lg text-gray">
                                    “We love this app. It makes management of guards very simple and has a ton of features that makes security operations easy for both guards and managers.”
                                </p>
                                <div className="">
                                    <Button variant="outline" icon={ArrowRight} iconSize="16px" iconColor={'#1D2939'} className={'!py-3 dblue !border-gray-border text-dblue font-semibold text-[15px] lg:text-[17px]'}>
                                        Read Success Story
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default FeturedCustomer