"use client"
const Heading = ({ title, className }) => {
  return (
    <>
      <h1 className={`mt-4 text-[40px] lg:text-[48px] leading-[48px] lg:leading-[56px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize ${className}`}>
        {title}
      </h1>
    </>
  );
};

export default Heading;
