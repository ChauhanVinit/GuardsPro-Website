"use client";
const Tag = ({ className, title }) => {
  return (
    // <span className={`text-base 2xl:text-lg font-semibold capitalize tracking-[-0.5px] text-[#0057C2] px-5 relative
    //   before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]
    //   after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 after:w-2 after:h-2 after:rounded-[2.96px] after:bg-[#1F95FF]
    //   ${className}`}>
    //   {title}
    // </span>

    <span className={`lg:text-[17px] lg:leading-[24px] tracking-[0px] font-semibold capitalize text-[#2944CC] px-5 relative
      before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:rounded-[2.96px] before:bg-[#1F95FF]
        ${className}`}>
        {title}
    </span>
  );
};

export default Tag;
