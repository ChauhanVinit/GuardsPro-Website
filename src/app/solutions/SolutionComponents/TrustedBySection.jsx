import React from 'react'
import Image from 'next/image'
import Heading from '@/app/utils/Heading'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const defaultCompanyLogos = [
    { src: RockymountailLogo, alt: "Rocky Mountain Security" },
    { src: GuardexLogo, alt: "Guardex Security Services" },
    { src: MilLogo, alt: "MIL Security" },
    { src: SnowbirdLogo, alt: "Snowbird Security" },
    { src: SentturianLogo, alt: "Sentturian Security" },
    { src: SouthNorthLogo, alt: "South North Limited" },
    { src: AoeLogo, alt: "AOE Security" },
    { src: AirLogo, alt: "Air Security" },
];

export default function TrustedBySection({
    heading = 'Versatile solutions trusted by 1500+ businesses',
    logos = defaultCompanyLogos,
}) {
    return (
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-10 xl:py-16 2xl:py-[100px]'>
            <h2 className={`mt-4 text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center`}>{heading}</h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 pt-6 whitespace-nowrap px-10">
                {logos.map((company, index) => (
                    <div key={index} className="flex-shrink-0">
                        <Image src={company.src} alt={company.alt} className="w-auto h-[56px] lg:h-[72px]"/>
                    </div>
                ))}
            </div>
        </div>
    )
}


