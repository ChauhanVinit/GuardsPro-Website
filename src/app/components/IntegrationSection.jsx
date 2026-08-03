"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HeaderIntegrationLogo } from "../components/data";

const HeaderIntegration = ({ onClick }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <div className="w-full px-8 py-2.5 flex items-center bg-[#F8F9F9] rounded-full">
            <span className="text-xs font-semibold tracking-widest text-[#2944CC] uppercase flex items-center shrink-0 mr-12">
                Integrations
            </span>

            <div className="flex items-center gap-2">
                {HeaderIntegrationLogo.map((item, index) => (
                    <div key={index} className="w-10 h-10 flex items-center justify-center shrink-0" onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
                        <Image src={hoveredIndex === index ? item.hoverLogo : item.logo} alt={item.alt} width={32} height={32}/>
                    </div>
                ))}
            </div>

            <Link href="/integration" onClick={onClick} className="ml-8 inline-flex items-center justify-center h-9 px-6 text-sm font-medium text-[#2944CC] bg-[#EDF2FF] rounded-full whitespace-nowrap shrink-0 transition-colors hover:bg-[#DCE6FF]">
                View all
            </Link>
        </div>
    );
};

export default HeaderIntegration;