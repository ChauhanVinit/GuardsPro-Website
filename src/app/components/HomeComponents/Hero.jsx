import React, { useRef } from 'react'
import Image from 'next/image'
import star from '@/assets/images/StarsGreen.svg'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import Tick from '@/assets/images/Tick-02.svg'
import bgImage from '@/assets/images/gwpHeroBg.png';
import Link from 'next/link'

const Hero = () => {
    const h1Ref = useRef(null);
    //const h6Ref = useRef(null);
    const benefitsRef = useRef(null);
    const heroMedia = useRef(null);
    const carouselTrackRef = useRef(null);

    const benefits = [
        {
            text: 'Professionally Oversee Your Security Operations',
        },
        {
            text: 'Foster Long-Term Client Relationships',
        },
        {
            text: 'Boost Security Guard Productivity Beyond Limits',
        },
    ]

    const carouselWords = [
        'Profitability',
        'Efficiency',
        'Productivity',
        'Professionalism',
        'Client Satisfaction',
    ];

    useGSAP(() => {
        const h1Words = h1Ref.current?.querySelectorAll('.animate-word');
        if (h1Words) {
            gsap.set(h1Words, { y: 50, opacity: 0 });
            gsap.to(h1Words, {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.1,
                ease: "power2.out",
                delay: 0.002
            });
        }

        // if (h6Ref.current) {
        //     gsap.set(h6Ref.current, { y: 30, opacity: 0 });
        //     gsap.to(h6Ref.current, {
        //         y: 0,
        //         opacity: 1,
        //         duration: 0.2,
        //         ease: "power2.out",
        //         delay: 1.2
        //     });
        // }

        const benefitItems = benefitsRef.current?.querySelectorAll('li');
        if (benefitItems) {
            gsap.set(benefitItems, { x: -30, opacity: 0 });
            gsap.to(benefitItems, {
                x: 0,
                opacity: 1,
                duration: 0.1,
                stagger: 0.2,
                ease: "power2.out",
                delay: 1.5
            });
        }

        if (heroMedia.current) {
            gsap.set(heroMedia.current, { scale: 0, opacity: 0 });
            gsap.to(heroMedia.current, {
                scale: 1,
                opacity: 1,
                duration: 1,
                delay: 2.25,
                ease: "elastic.out(1, 1)",
                onComplete: () => {
                    gsap.to(heroMedia.current, {
                        scale: 1,
                        duration: 0.1,
                        ease: "power2.out",
                        yoyo: true,
                        repeat: 1
                    });
                }
            });
        }

        if (carouselTrackRef.current) {
            const track = carouselTrackRef.current;
            const items = track.children;
            if (items && items.length > 0) {
                const itemHeight = items[0].offsetHeight;
                gsap.set(track, { y: 0 });

                const slideDuration = 0.3;
                const stayDuration = 1.4;

                const steps = items.length - 1;
                const tl = gsap.timeline({ repeat: -1 });
                for (let i = 1; i <= steps; i++) {
                    tl.to(track, {
                        y: -i * itemHeight,
                        duration: slideDuration,
                        ease: 'power2.inOut'
                    }, `+=${stayDuration}`);
                }
                tl.set(track, { y: 0 });
            }
        }
    });

    return (
        <div className="xs:px-0 px-4 pt-20 lg:pt-[160px] pb-[90px] pb-6 lg:pb-[130px] lg:py-0 bg-cover bg-center" style={{ backgroundImage: `url(${bgImage.src})` }}>
            <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative'>
                <div className='flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-9'>
                    <div className='col-span-1 lg:col-span-6 xl:col-span-6'>
                        <span className="text-[12px] leading-[20px] lg:text-[16px] lg:leading-[24px] font-semibold bg-gradient-to-r from-[#CDFFC9]/40 to-[#F1FEEA]/40 border border-[#2BFF51]/30 text-[#009933] mb-4 px-4 py-[7.5px] rounded-[100px] inline-flex items-center gap-2">
                            <Image src={star} alt="heroStars" className='2xl:w-6 xl:w-5 lg:w-4 w-3.5 2xl:h-6 xl:h-5 lg:h-4 h-3.5' />
                            Top Cloud Platform for Smarter Security
                        </span>
                        <h1 className="sr-only">
                            #1 Physical Security Management Platform For Profitability
                        </h1>

                        <div ref={h1Ref} aria-hidden="true" className="text-[36px] md:text-[44px] 2xl:text-[51px] max-[398px]:text-[30px] max-[398px]:leading-[42px] text-[#1A1A1A] font-semibold mb-5 leading-[48px] md:leading-[56px] 2xl:leading-[62px] tracking-[-1px]">
                            <span className="inline-block">#1</span>{' '}
                            <span className="inline-block">Physical</span>{' '}
                            <span className="inline-block">Security</span>{' '}
                            <span className="inline-block">Management</span>{' '}
                            <span className="inline-block">Platform</span><br />
                            <span className="inline-block">For</span>{' '}

                            <span className="text-[#2944CC] inline-block align-baseline">
                                <span className="relative inline-flex overflow-hidden xl:h-[80px] h-[64px] max-[392px]:h-[52px] align-top -mt-2 -mb-2">
                                    <span ref={carouselTrackRef} className="flex flex-col">
                                    {[...carouselWords, carouselWords[0]].map((word, index) => (
                                        <span key={index} className="flex items-center shrink-0 xl:h-[80px] h-[64px] max-[392px]:h-[52px]">
                                            {word}
                                        </span>
                                    ))}
                                    </span>
                                </span>
                            </span>
                        </div>

                        <h6 className="text-[16px] md:text-[20px] 2xl:text-[22px] text-[#1A1A1A] font-semibold mb-6 leading-[20px] md:leading-[26px] 2xl:leading-[28px] tracking-[-0.5px]">
                            Streamline Your Private Patrol Operations
                        </h6>

                        <ul className="flex flex-col gap-3 text-[#1A1A1A]">
                            {[
                                "Professionally Oversee Your Security Operations",
                                "Foster Long-Term Client Relationships",
                                "Boost Security Guard Productivity Beyond Limits",
                            ].map((text, i) => (
                                <li key={i} className="text-[14px] md:text-[18px] 2xl:text-[20px] leading-[22px] md:leading-[26px] 2xl:leading-[28px] text-[#1A1A1A] font-semibold flex items-center gap-2 lg:gap-3 tracking-[0px]">
                                    <Image src={Tick} alt="check" width={20} height={20} className="inline-block" />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>

                        <div className='flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4 mt-8 sm:mt-12'>
    
                            <Link href="https://app.guardspro.com/register" className="w-full sm:w-auto">
                                <Button variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2944CC] text-white font-semibold text-[16px] md:text-[17px] hover:bg-[#1F3399]">
                                    <span className="w-full text-left">
                                        Sign Up For Free
                                    </span>
                                </Button>
                            </Link>

                            <Link href='/demo-request' className="w-full sm:w-auto">
                                <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                    <span className="w-full text-left">
                                        See Interactive Demo
                                    </span>
                                </Button>
                            </Link>

                        </div>
                    </div>
                    <div className="w-full max-w-full h-auto rounded-2xl object-cover">
                        <video loop autoPlay muted playsInline preload="auto" className="w-full h-auto rounded-2xl">
                            <source src="/videos/GP-New-Hero-Banner.mov" type="video/quicktime" />
                            <source src="/videos/GP-New-Hero-Banner.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
