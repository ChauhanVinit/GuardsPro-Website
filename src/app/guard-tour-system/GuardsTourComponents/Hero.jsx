"use client"
import React, { useRef } from 'react'
import Image from 'next/image'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Link from 'next/link'
import BannerBg from '@/assets/images/gwpHeroBg.png'
import heroImage from '@/assets/images/reportingHeroImage.png'
import Tag from '@/app/utils/Tag'
import Heading from '@/app/utils/Heading'

const Hero = ({
    tag = 'A shield for business’s safety',
    title = 'Harness The Power Of Custom Reporting With GuardsPro',
    highlightWord = 'GuardsPro',
    description = `Don’t let crucial reports get buried – use GuardsPro's
security reporting software to meticulously document
security operations and improve on-site incident
management.`,
    primaryCtaText = "Sign Up For Free",
    secondaryCtaText = 'View Demo',
    imageSrc = heroImage,
    bannerBg = BannerBg,
}) => {

    const hRef = useRef(null);
    const pRef = useRef(null);
    const heroMedia = useRef(null);

    useGSAP(() => {
        const hWords = hRef.current?.querySelectorAll('.animate-word');

        if (hWords) {
            gsap.set(hWords, { y: 50, opacity: 0 });
            gsap.to(hWords, {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.08,
                ease: "power2.out",
            });
        }

        gsap.fromTo(pRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, delay: 0.8 }
        );

        gsap.fromTo(heroMedia.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, delay: 1.2 }
        );
    });

    const words = String(title).split(' ');

    return (
        <div className='relative overflow-hidden pt-[20px] pb-4 lg:pb-[90px]
        after:absolute after:bottom-0 after:left-0 after:w-full after:h-32
        after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
            <Image src={bannerBg} alt='background image' fill priority className='absolute inset-0 w-full h-full object-cover z-10'/>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] mx-auto px-4 md:px-8 xl:px-6 pt-16 lg:pt-[160px] pb-16 lg:pb-[90px] relative z-20'>
                <div className='flex flex-col lg:flex-row items-start justify-between gap-8 md:gap-8 lg:gap-16'>
                    <div className='w-full max-w-[535px] text-left'>
                        <Heading title={title} className="text-left" />
                        <p ref={pRef} className="mt-4 lg:mt-6 lg:mb-12 xl:mt-6 text-left text-[18px] lg:text-[20px] leading-[28px] lg:leading-[32px] text-[#1A1A1A]">
                            {description}
                        </p>
                        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 items-center lg:items-start justify-center lg:justify-start sm:px-0'>
                            <Link href="https://app.guardspro.com/register" className="w-full sm:w-auto">
                                <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2F4ED8] text-white font-semibold text-sm lg:text-base hover:bg-[#1F3399]">
                                    <span className="w-full text-left">
                                        {primaryCtaText}
                                    </span>
                                </Button>
                            </Link>

                            <Link href="/demo-request" className="w-full sm:w-auto">
                                <Button variant="outline" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                    <span className="w-full text-left">
                                        {secondaryCtaText}
                                    </span>
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className='w-full max-w-full h-auto rounded-2xl object-cover'>
                        <Image ref={heroMedia} src={imageSrc} alt='Banner Image' className='w-full h-auto'/>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Hero