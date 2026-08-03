import React from 'react'
import IMage from "../../assets/images/Customer-Success/IMage-3.avif"
import Customer from "../../assets/images/Gary-Munoz-Profile.svg"
import Image from 'next/image'
const GuardsPro = () => {
    return (
        <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 m-auto my-8 lg:my-[80px]'>
            <div className='w-full max-w-[894px] m-auto border border-[#DBDBDB] rounded-2xl shadow-[0_4px_54px_0_rgba(0,0,0,0.06)]'>
                <Image src={IMage} alt="Image" className='w-full'/>
                <div className='py-6 lg:py-8 px-6 lg:px-[42px]'>
                    <p className='font-semibold text-lg lg:text-xl 2xl:text-2xl'>We feel that GuardsPro has significantly boosted our guards’ productivity,  accountability and clients’ confidence in our services.</p>
                    <div className='w-14 bg-gray-300 rounded-3xl h-1 my-6'></div>
                    <div className='flex gap-4'>
                        <Image src={Customer} alt="Customer-image" className='w-[48px] lg:w-[60px]' />
                        <div>
                            <h5 className='font-semibold text-base xl:text-lg 2xl:text-xl'>Gary Munoz</h5>
                            <p className='text-sm xl:text-base  2xl:text-lg text-gray-500'>Metroline Security Services</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GuardsPro