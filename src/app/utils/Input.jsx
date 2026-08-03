import React from "react";

const Input = ({type,placeholder,value,name,id,onChange,className, ...props}) => {
  return (
    <input type={type} id={id} placeholder={placeholder} value={value} name={name} onChange={onChange} className={`w-full border h-14 border-[#B4BBCC] rounded-lg bg-white px-4  outline-none ring-0 placeholder:text-[#475467] jakarta-sans  text-base font-normal text-dark  ${className} `} {...props}/>
  );
};

export default Input;
