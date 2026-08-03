import React from 'react'
import Image from 'next/image';
import BannerBg from '../../assets/images/gwpHeroBg.png'
import CustomerA from '../../assets/images/Customer-01.svg'
import CustomerB from '../../assets/images/Customer-02.svg'
import IOS from '../../assets/images/IOS-02.png'
import StarRating from '../utils/StarRating'
import playStore from '../../assets/images/PlayStore-02.png'
import capterra from '../../assets/images/capterra.png'
import softwareAdvice from '../../assets/images/software advice.png'

const reviews = [
    {
        img: softwareAdvice,
        alt: "softwareAdvice",
        text: "The ultimate solution for security firms to manage their security operations.",
        rating: 5,
    },
    {
        img: capterra,
        alt: "capterra",
        text: "Leading security guard management software with tons of useful features.",
        rating: 4,
    },
    {
        img: playStore,
        alt: "playStore",
        text: "An app to help both guards and managers run seamless security operations.",
        rating: 3,
    },
    {
        img: IOS,
        alt: "ios",
        text: "Great app with great features that guards and managers can rely on.",
        rating: 5,
    },
];
const HeroSection = () => {
    return (
        <div className='relative overflow-hidden pt-24 lg:pt-[182px] pb-10 xl:pb-16 2xl:pb-20 after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
            <Image src={BannerBg} className='absolute w-full h-full inset-0 z-10 object-cover object-center' alt='Main Banner' />
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20'>
                <div className='w-full relative'>
                    <h1 className="mt-4 text-[28px] lg:text-[56px] leading-[36px] lg:leading-[64px] tracking-[-1px] text-[#1A1A1A] font-semibold capitalize text-center max-w-3xl mx-auto">Our Client's Success Is Our Greatest Achievement</h1>
                    <p className="text-[20px] xl:text-[22px] leading-[26px] xl:leading-[28px] tracking-[-0.5px] font-medium text-[#1A1A1A] text-center mt-4 lg:mt-6 max-w-[788px] mx-auto">From small security firms to large multi-site operations, GuardsPro helps teams simplify management, increase efficiency, and provide better service through powerful and easy-to-use technology.</p>
                    <div className='xl:block hidden xl:max-w-24 max-w-16 absolute top-2 left-2 lg:top-2 lg:-left-8 xl:top-2 xl:left-6 px-1 pt-1 bg-white rounded-t-full shadow-[0_2.52px_12.6px_0_rgba(0,0,0,0.08)]'>
                        <Image src={CustomerA} alt='Customer Image' className='w-12 md:w-16 lg:w-20 xl:w-[86px] h-auto mx-auto' />
                        <StarRating rate={4} size="11px" className="justify-center mt-2 mb-1" />
                        <div className='py-1 text-center'>
                            <h5 className="jakarta-sans text-[10px] leading-[14px] tracking-[0px] font-semibold text-[#344054]">Gary Munoz</h5>
                            <p className="jakarta-sans text-[10px] leading-[14px] tracking-[0px] font-normal text-[#344054]">Metroline Security</p>
                        </div>
                    </div>
                    <div className='xl:block hidden xl:max-w-24 max-w-16 absolute bottom-0 right-2 lg:bottom-0 lg:-right-12 xl:bottom-0 xl:right-6 px-1 pt-1 bg-white rounded-t-full shadow-[0_2.52px_12.6px_0_rgba(0,0,0,0.08)]'>
                        <Image src={CustomerB} alt='Customer Image' className='w-12 md:w-16 lg:w-20 xl:w-[86px] h-auto mx-auto' />
                        <StarRating rate={4} size="12px" className="justify-center mt-2 mb-1" />
                        <div className='py-1 text-center'>
                            <h5 className="jakarta-sans text-[10px] leading-[14px] tracking-[0px] font-semibold text-[#344054]">Bernard Bentley</h5>
                            <p className="jakarta-sans text-[10px] leading-[14px] tracking-[0px] font-normal text-[#344054]">Northwest Agency</p>
                        </div>
                    </div>
                </div>
                <div className="mt-12 lg:mt-20 grid grid-cols-12 gap-6">
                    {reviews.map((item, idx) => (
                        <div key={idx} className="col-span-12 sm:col-span-6 xl:col-span-3 p-6 lg:p-10 lg:rounded-4xl rounded-2xl bg-white border border-[#E6E6E6] shadow-[0_15px_20px_0_rgba(0,0,0,0.05)] text-center">
                            <Image src={item.img} alt={item.alt} className="h-10 w-auto mx-auto" />
                            <div className="mt-4 flex items-center justify-center pb-5 border-b border-[#EAEAEA]">
                                <StarRating rate={item.rating} />
                            </div>
                            <p className="pt-5 text-[20px] leading-[28px] tracking-[-0.5px] font-semibold text-[#1A1A1A] text-left">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default HeroSection