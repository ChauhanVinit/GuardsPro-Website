'use client'
import Heading from '@/app/utils/Heading'
import Tag from '@/app/utils/Tag'
import Image from 'next/image'
import tick from '@/assets/images/tick.svg'
import cross from '@/assets/images/cancel.svg'
import Button from '@/app/utils/Button'
import { ArrowRight } from '@/app/data/hugeicons'

const Keytalk = () => {
    const comparisonData = {
        without: {
            title: 'Without GuardsPro',
            bgColor: 'bg-[#FFFBF2]',
            borderColor: 'border-[#FFE1A7]',
            iconBgColor: 'bg-[#FEF1F1]',
            icon: cross,
            items: [
                'No common thread',
                'Lack of skills',
                'Old-fashioned tactics',
                'Waiting for requests',
                'Little coherence'
            ]
        },
        with: {
            title: 'With GuardsPro',
            bgColor: 'bg-gradient-to-b from-[#BFECFF] to-[#F3FCFF]',
            borderColor: 'border-[#31EBFF]',
            iconBgColor: 'bg-[#E4FFEA]',
            icon: tick,
            items: [
                'Clear strategy and vision',
                'All B2B marketing skills at your fingertips',
                'Modern marketing tactics',
                'Actively following up on signals',
                'Cohesion between marketing services'
            ],
            showButton: true
        }
    }                                                                                                                           
    return (  
        <div className='w-full px-4 xs:px-0 py-10 lg:py-[60px] xl:py-[100px]'>
            <div className='w-full xs:container xl:max-w-[1240px] mx-auto'>
                <Tag title='Key Talk' />
                <Heading title={`Why companies choose GuardsPro\n Security system`} className={'sm:whitespace-pre-line !text-dark'} />
                <div className='grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-end mt-8 md:mt-10 lg:mt-[60px]'>
                    {/* Without GuardsPro Card */}
                    <div className={`grid grid-cols-1 md:col-span-5 p-8 lg:p-10 rounded-[40px] ${comparisonData.without.bgColor} border ${comparisonData.without.borderColor}`}>
                        <h3 className='text-[32px] !leading-10 font-semibold tracking-[-1px] text-dark mb-8'>{comparisonData.without.title}</h3>

                        {comparisonData.without.items.map((item, index) => (
                            <div key={index} className='inline-flex items-center gap-6 mb-4'>
                                <div className={`inline-flex items-center justify-center min-w-6 h-6 rounded-full ${comparisonData.without.iconBgColor}`}>
                                    <Image src={comparisonData.without.icon} className='min-w-4 h-4' alt='icon' />
                                </div>
                                <h4 className='text-xl sm:text-2xl sm:!leading-8 tracking-[0.5px] font-semibold text-dark'>{item}</h4>
                            </div>
                        ))}
                    </div>
                                                       
                    {/* With GuardsPro Card */}
                    <div className={`grid grid-cols-1 md:col-span-7 p-8 lg:p-10 rounded-[40px] ${comparisonData.with.bgColor} border ${comparisonData.with.borderColor}`}>
                        <h3 className='text-[32px] !leading-10 font-semibold tracking-[-1px] text-dark mb-8'>{comparisonData.with.title}</h3>
                                                 
                        {comparisonData.with.items.map((item, index) => (
                            <div key={index} className='inline-flex items-center gap-6 mb-4'>
                                <div className={`inline-flex items-center justify-center min-w-6 h-6 rounded-full ${comparisonData.with.iconBgColor}`}>
                                    <Image src={comparisonData.with.icon} className='min-w-4 h-4' alt='icon' />
                                </div>
                                <h4 className='text-xl sm:text-2xl sm:!leading-8 tracking-[0.5px] font-semibold text-dark'>{item}</h4>
                            </div>
                        ))}
                                                                         
                        {comparisonData.with.showButton && (
                            <div className='mt-4 inline-flex items-center gap-4'>
                                <Button variant='solid' icon={ArrowRight} iconPosition='right' iconSize='16px'>
                                    Get Started-It's Free
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Keytalk