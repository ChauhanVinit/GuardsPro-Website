import React from 'react'

const Textarea = ({ onChange, placeholder, name, value, className, ...props }) => {
  return (
    <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} className={`!min-h-[106px] w-full border border-[#B4BBCC] rounded-lg py-[18px] px-4 outline-none ring-0 placeholder:text-[#475467] jakarta-sans text-base font-normal text-dark ${className} `} {...props} />
  )
}

export default Textarea
