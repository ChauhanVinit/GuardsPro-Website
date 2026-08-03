"use client"
import React from "react";
import { TickIcon } from "@/app/data/hugeicons";

const Checkbox = ({ onChange, label, index = "consent", labelClass, hasElements, disabled, checked = false }) => {
    const handleChange = () => {
        if (disabled) return;
        onChange?.(!checked);
    };

    return (
        <div className={`flex items-start w-full gap-4 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
            <div className="">
                <input id={"sga_" + index} className="peer hidden" type="checkbox" checked={checked} onChange={handleChange} disabled={disabled} />
                <label htmlFor={"sga_" + index} className={`relative top-1.5 flex items-center justify-center h-4 w-4 rounded border-2 border-[#DBDBDB] bg-[#FAFCFF] peer-checked:bg-[#1C1C1C] peer-checked:border-[#1C1C1C] dark:peer-checked:border-white dark:peer-checked:bg-white smooth ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${hasElements ? "rounded-full" : "rounded"}`}>
                    {checked &&
                        (hasElements ? (
                            <div className="w-[5px] h-[5px] bg-white dark:bg-primary rounded-full absolute"></div>
                        ) : (
                            <TickIcon />
                        ))}
                </label>
            </div>

            <div className="flex-1">
                <p className="jakarta-sans text-sm !leading-6 font-normal text-dark">
                    {label}
                </p>
            </div>
        </div>
    );
};

export default Checkbox;
