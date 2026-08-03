"use client"
import React, { useEffect, useRef, useState } from 'react'
import icon1 from '@/assets/images/stats/icon1.svg';
import icon2 from '@/assets/images/stats/icon2.svg';
import icon3 from '@/assets/images/stats/icon3.svg';
import icon4 from '@/assets/images/stats/icon4.svg';
import Image from 'next/image';

const stats = [
    {
        icon: icon1,
        value: "70 K+",
        description: "Site Tour Generated",
    },
    {
        icon: icon2,
        value: "8.5 M+",
        description: "Hourly Reports",
    },
    {
        icon: icon3,
        value: "140 K+",
        description: "Incident Submissions",
    },
    {
        icon: icon4,
        value: "160 K+",
        description: "Pass-Downs Logs",
    },
];
const parseStatValue = (valueString) => {
    const match = valueString.match(/^\s*([0-9]+(?:\.[0-9]+)?)\s*([KM])?\+?\s*$/i);
    if (!match) {
        return { raw: valueString };
    }

    const numberPartString = match[1];
    const unit = match[2] ? match[2].toUpperCase() : '';
    const decimals = numberPartString.includes('.') ? numberPartString.split('.')[1].length : 0;
    const numberPart = parseFloat(numberPartString);
    const showPlus = /\+\s*$/.test(valueString);

    return { numberPart, unit, decimals, showPlus };
};

const CountUp = ({ valueString, duration = 1500, startFactor = 0.6 }) => {
    const parsed = parseStatValue(valueString);
    if (parsed.raw) {
        return <span>{valueString}</span>;
    }

    const { numberPart, unit, decimals, showPlus } = parsed;
    const [current, setCurrent] = useState(Math.max(0, numberPart * startFactor));
    const frameRef = useRef(null);
    const startRef = useRef(null);
    const hasAnimatedRef = useRef(false);
    const elRef = useRef(null);
    const [inView, setInView] = useState(false);
    const lastScrollYRef = useRef(0);
    const scrollDirectionRef = useRef('down');

    useEffect(() => {
        lastScrollYRef.current = typeof window !== 'undefined' ? (window.scrollY || 0) : 0;
        const handleScroll = () => {
            const currentY = window.scrollY || 0;
            scrollDirectionRef.current = currentY > lastScrollYRef.current ? 'down' : 'up';
            lastScrollYRef.current = currentY;
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!elRef.current) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && scrollDirectionRef.current === 'down') {
                        setInView(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0, rootMargin: '0px 0px -10% 0px' }
        );
        observer.observe(elRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (hasAnimatedRef.current || !inView) return;
        hasAnimatedRef.current = true;

        const startValue = Math.max(0, numberPart * startFactor);
        setCurrent(startValue);

        const step = (timestamp) => {
            if (startRef.current == null) startRef.current = timestamp;
            const elapsed = timestamp - startRef.current;
            const t = Math.min(1, elapsed / duration);
            const next = startValue + (numberPart - startValue) * t;
            setCurrent(next);
            if (t < 1) {
                frameRef.current = requestAnimationFrame(step);
            } else {
                setCurrent(numberPart);
                if (frameRef.current) cancelAnimationFrame(frameRef.current);
            }
        };

        frameRef.current = requestAnimationFrame(step);
        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, [numberPart, duration, startFactor, inView]);

    const formatted = `${current.toFixed(decimals)}${unit ? ` ${unit}` : ''}${showPlus ? '+' : ''}`;
    return <span ref={elRef}>{formatted}</span>;
};
const CompanyStats = () => {
    return (
        <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-6 px-4 mx-auto py-8 lg:py-[56px] grid grid-cols-2 lg:grid-cols-12 lg:gap-6 gap-4">
            {stats.map((stat, idx) => (
                <div key={stat.description} className="col-span-1 lg:col-span-3">
                    <div className="flex flex-col items-center lg:items-start lg:p-6 p-4 h-full border-2 border-[#C9FAFF] shadow-[0px_30px_40px_0px_#85858514] rounded-2xl">
                        <Image src={stat.icon} alt="icon" width={40} height={40} />
                        <h2 className="text-[28px] md:text-[30px] 2xl:text-[32px] font-semibold text-[#1A1A1A] mt-4 2xl:mt-6 mb-1 leading-[36px] md:leading-[40px] tracking-[-1px]"><CountUp valueString={stat.value} /></h2>
                        <h3 className="text-[14px] md:text-[16px] text-center lg:text-left font-semibold text-[#666666] leading-[20px] md:leading-[24px] tracking-[-0.5px]">{stat.description}</h3>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default CompanyStats