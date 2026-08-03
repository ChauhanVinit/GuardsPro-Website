import React, { useRef } from 'react'
import Image from 'next/image'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'

const Hero = ({
    title,
    titleWords,
    subtitle,
    background,
    backgroundAlt = '',
    media,
    mediaAlt = '',
    primaryCta,
    secondaryCta,
    highlightIndices = []
}) => {
    const hRef = useRef(null)
    const pRef = useRef(null)
    const heroMedia = useRef(null)

    useGSAP(() => {
        const hWords = hRef.current?.querySelectorAll('.animate-word')

        if (hWords) {
            gsap.set(hWords, { y: 50, opacity: 0 })

            gsap.to(hWords, {
                y: 0,
                opacity: 1,
                duration: 0.4,
                stagger: 0.1,
                ease: 'power2.out',
                delay: 0.002
            })
        }

        if (pRef.current) {
            gsap.set(pRef.current, { y: 30, opacity: 0 })

            gsap.to(pRef.current, {
                y: 0,
                opacity: 1,
                duration: 0.2,
                ease: 'power2.out',
                delay: 1.2
            })
        }

        if (heroMedia.current) {
            gsap.set(heroMedia.current, {
                scale: 0,
                opacity: 0
            })

            gsap.to(heroMedia.current, {
                scale: 1,
                opacity: 1,
                duration: 1,
                delay: 1.75,
                ease: 'elastic.out(1, 1)',
                onComplete: () => {
                    gsap.to(heroMedia.current, {
                        scale: 1,
                        duration: 0.1,
                        ease: 'power2.out',
                        yoyo: true,
                        repeat: 1
                    })
                }
            })
        }
    })

    const words =
        Array.isArray(titleWords) && titleWords.length
            ? titleWords
            : typeof title === 'string'
            ? title.split(' ')
            : []

    return (
        <div className="relative overflow-hidden pt-22 lg:pt-[175px] pb-[90px]  after:absolute after:bottom-0 after:left-0 after:w-full after:h-32 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10">
            
            {/* Background */}
            <Image src={background} alt={backgroundAlt} fill priority className="absolute inset-0 w-full h-full object-cover object-center z-0"/>

            {/* Content */}
            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-6 px-4 mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center">

                {/* Left Content */}
                <div className="col-span-1 lg:col-span-6 sm:text-center lg:text-left">

                    <h1 ref={hRef} className="text-[28px] leading-[36px] lg:text-[56px] lg:leading-[64px] tracking-[-1px] text-[#1A1A1A] font-semibold capitalize">
                        {words
                            .map((word, idx) => (
                                <span key={idx}
                                    className={`animate-word inline-block opacity-0 ${
                                        highlightIndices.includes(idx)
                                            ? 'text-brand'
                                            : ''
                                    }`}>
                                    {word}
                                </span>
                            ))
                            .reduce((prev, curr) => [prev, ' ', curr])}
                    </h1>

                    {subtitle && (
                        <p ref={pRef} className="mt-4 lg:mt-6 text-left text-[18px] lg:text-[20px] leading-[30px] lg:leading-[32px] text-[#1A1A1A]">
                            {subtitle}
                        </p>
                    )}

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8 items-center lg:items-start justify-center lg:justify-start">

                        {primaryCta?.text && (
                            <div className="w-full sm:w-auto">
                                <Button url={primaryCta.url || primaryCta.href} variant={primaryCta.variant || 'solid'} icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full bg-[#2F4ED8] text-white font-semibold text-sm lg:text-base hover:bg-[#1F3399] capitalize">
                                    <span className="w-full text-left">
                                        {primaryCta.text}
                                    </span>
                                </Button>
                            </div>
                        )}

                        {secondaryCta?.text && (
                            <div className="w-full sm:w-auto">
                                <Button url={secondaryCta.url || secondaryCta.href} variant={secondaryCta.variant || 'outline'} icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full sm:w-auto !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459] capitalize">
                                    <span className="w-full text-left">
                                        {secondaryCta.text}
                                    </span>
                                </Button>
                            </div>
                        )}

                    </div>
                </div>

                {/* Right Image */}
                <div className="col-span-1 lg:col-span-6">
                    {media && (
                        <Image ref={heroMedia} src={media} alt={mediaAlt} className="w-full max-w-[640px] lg:max-w-none mx-auto lg:mx-0 h-auto relative z-20"/>
                    )}
                </div>

            </div>
        </div>
    )
}

export default Hero