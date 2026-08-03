"use client"
import Image from 'next/image';
import React from 'react'


const MembersStack = ({ members }) => {
    return (
        <div className='flex'>
            {members.map((member, index) => {
                return (
                    <div key={index} className={`first:ml-0 -ml-[14px]`}>
                        <Image src={member} className='w-10 h-10' alt='Member Image' />
                    </div>
                );
            })}
        </div>
    )
}

export default MembersStack