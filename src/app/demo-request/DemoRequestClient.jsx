"use client";
import React, { useState } from "react";
import Hero from "../components/DemoRequest/Hero";
import FreeTrial from "../components/HomeComponents/FreeTrial";
import Heading from "../utils/Heading";
import Input from "../utils/Input";
import Textarea from "../utils/Textarea";
import Checkbox from "../utils/Checkbox";
import Button from "@/app/utils/Button";
import { ArrowRight, StarIcon } from "../data/hugeicons";
import Image from "next/image";
import logoA from "@/assets/images/companies/logo4.png";
import logoB from "@/assets/images/companies/logo1.png";
import logoC from "@/assets/images/companies/logo3.png";
import logoD from "@/assets/images/companies/logo5.png";
import logoE from "@/assets/images/Direct-protective.png";
import logoF from "@/assets/images/rangitikei-02.png";
import logoG from "@/assets/images/armorLogo.png";
import logoH from "@/assets/images/kingsguard.png";
import g2 from "@/assets/images/g2.png";
import capterra from "@/assets/images/capterra.png";
import bannerBg from '@/assets/images/gwpHeroBg.png';
import { showErrorToast, showSuccessToast } from '@/app/utils/toast';
import Dropdown from '../utils/Dropdown';
import { positionOptions } from '../data/positionOptions';
import { numberOfGuardsOptions } from '../data/numberOfGuardsOptions';
import { getFormDropdownBtnStyle } from '../utils/formDropdownStyle';

const isOnlyLetters = (value) => /^[A-Za-z\s]+$/.test(value)
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
const isValidPhone = (value) => /^[0-9]{10,14}$/.test(value)

const countries = [
    { code: "+1", iso: "us", name: "United States" },
    { code: "+44", iso: "gb", name: "United Kingdom" },
    { code: "+91", iso: "in", name: "India" },
    { code: "+61", iso: "au", name: "Australia" },
    { code: "+81", iso: "jp", name: "Japan" },
    { code: "+49", iso: "de", name: "Germany" },
    { code: "+33", iso: "fr", name: "France" },
    { code: "+55", iso: "br", name: "Brazil" },
];

const initialFormData = {
    fullName: "",
    company: "",
    email: "",
    position: "",
    countryCode: "+1",
    phone: "",
    message: "",
    numberOfGuards: "",
    consent: false,
};

const DemoRequest = () => {
    const [errors, setErrors] = useState({})
    const [formData, setFormData] = useState(initialFormData)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }))
    }

    const handleDropdownSelect = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleCheckbox = (checked) => {
        setFormData((prev) => ({
            ...prev,
            consent: checked
        }))
        if (checked) {
            setErrors((prev) => ({ ...prev, consent: "" }))
        }
    }

    const handleBlur = (e) => {
        const { name, value } = e.target

        let error = ""

        if (!value.trim()) {
            error = `${name.replace(/([A-Z])/g, " $1")
                .replace(/^./, (str) => str.toUpperCase())} is Required`
        } else {
            if (name === "fullName" && !isOnlyLetters(value)) {
                error = "Full Name Should Contain Only Letters"
            }

            if (name === "email" && !isValidEmail(value)) {
                error = "Invalid Email Address"
            }

            if (name === "phone" && !isValidPhone(value)) {
                error = "Invalid Phone Number"
            }
        }

        setErrors((prev) => ({
            ...prev,
            [name]: error,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        let newErrors = {}

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Name is Required';
        } else if (!isOnlyLetters(formData.fullName)) {
            newErrors.fullName = 'Name Should Contain Only Letters';
        }

        if (!formData.company.trim()) {
            newErrors.company = 'Company Name is Required';
        }

        if (!formData.position.trim()) {
            newErrors.position = 'Position is Required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is Required';
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Enter a Valid Email ID';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone Number is Required';
        } else if (!isValidPhone(formData.phone)) {
            newErrors.phone = 'Enter a Valid Phone Number';
        }

        if (!formData.numberOfGuards) {
            newErrors.numberOfGuards = 'Number of Guards is Required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is Required';
        }

        if (!formData.consent) {
            newErrors.consent = 'Please accept the consent checkbox to continue.'
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) {
            return
        }

        setIsSubmitting(true)

        try {
            setFormData(initialFormData)
            showSuccessToast(
                'Online demo requests are not available yet. Please visit our Contact page and our team will help schedule your demo.',
                'Thank you for your interest'
            )
        } catch (error) {
            console.error('Demo request submission failed:', error)
            showErrorToast('Unable to submit the form. Please try again later.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            {/* <Hero /> */}
            <div className="w-full relative mt-[60px] overflow-hidden bg-white py-10 xl:py-16 2xl:py-20">
                <div className="absolute inset-x-0 top-0 h-[420px] md:h-[580px] lg:h-[630px] xl:h-[760px] overflow-hidden z-0">
                    <Image src={bannerBg} alt="background pattern" fill priority className="object-cover object-top" />

                    <div className="absolute inset-x-0 bottom-0 h-[160px] bg-gradient-to-b from-transparent via-white/70 to-white" />
                </div>
                <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto">
                    <div className="grid grid-cols-1 xl:grid-cols-12 lg:px-6 xl:px-10 lg:pt-10 relative">
                        <div className="col-span-12 xl:col-span-5">
                            <div className="h-56 xl:h-80 absolute top-1 left-0 hidden lg:block rounded-4xl bg-gradient-to-r w-full z-10 from-[#1F95FF] to-[#004EAE] p-8">
                            </div>
                            <div className="relative z-20">
                                <div className="hidden lg:block text-center xl:text-left">
                                    <Heading title={"Book Your\n Free Demo Now!"} className={"text-white"} />
                                    <p className="mt-4 lg:mt-6 jakarta-sans font-semibold text-[18px] leading-[28px] tracking-[0px] text-white">
                                        Discover GuardsPro through a brief live demo and see how our all-in-one security guard management software can enhance your security operations.
                                    </p>
                                </div>
                                <h3 className="text-center xl:text-left mt-6 lg:mt-24 xl:mt-28 jakarta-sans text-[28px] lg:text-[32px] leading-[36px] lg:leading-[40px] tracking-[-1px] text-[#1A1A1A] font-semibold capitalize mb-6 lg:mb-8">
                                    Large Number of Security Teams Trust GuardsPro To Manage Their Operations
                                </h3>
                                <div className="flex items-center justify-center xl:justify-start gap-6 md:gap-10 lg:gap-12 mb-6 lg:mb-8">
                                    <Image src={logoA} alt="Logo A" className="h-10 md:h-12 lg:h-16 w-auto" />
                                    <Image src={logoB} alt="Logo B" className="h-10 md:h-12 lg:h-16 w-auto" />
                                    <Image src={logoC} alt="Logo C" className="h-10 md:h-12 lg:h-16 w-auto" />
                                    <Image src={logoH} alt="Logo H" className="h-10 md:h-12 lg:h-16 w-auto" />
                                </div>
                                <div className="flex items-center justify-center xl:justify-start gap-5 md:gap-7 lg:gap-9">
                                    <Image src={logoD} alt="Logo D" className="h-10 md:h-12 lg:h-16 w-auto" />
                                    <Image src={logoE} alt="Logo E" className="h-10 md:h-12 lg:h-16 w-auto" />
                                    <Image src={logoF} alt="Logo F" className="h-10 md:h-12 lg:h-16 w-auto" />
                                    <Image src={logoG} alt="Logo G" className="h-10 md:h-12 lg:h-16 w-auto" />
                                </div>
                            </div>

                            <div className="w-full h-[1px] bg-[#E8E8E8] xl:max-w-[454px] my-8 lg:my-[60px]"></div>
                            <div>
                                <div className="flex items-center justify-center xl:justify-start gap-6 lg:gap-8 mb-3 lg:mb-[18px]">
                                    <Image src={g2} alt="Icon" className="h-8 lg:h-10 w-auto" />
                                    <div className="h-6 lg:h-7 w-[1px] bg-[#1D2939]/25"></div>
                                    <Image src={capterra} alt="Capeterra" className="h-8 lg:h-10 w-auto" />
                                </div>
                                <div className="flex items-center justify-center xl:justify-start gap-1">
                                    <StarIcon size="18px" color="#F79009" />
                                    <p className="jakarta-sans font-medium text-base lg:text-lg !leading-8 lg:!leading-9 text-[#475467]">
                                        <span className="font-bold">4.9</span> out of 5 based on 221
                                        reviews
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="hidden xl:block col-span-1"></div>

                        <form onSubmit={handleSubmit} autoComplete="off" className="xl:mt-0 mt-10 relative z-20 col-span-12 xl:col-span-6 bg-white p-6 md:p-8 lg:p-10 rounded-xl border border-[#DBDBDB] shadow-[0px_4px_54px_0px_rgba(0,0,0,0.06)]">
                            <h3 className="font-semibold text-[24px] leading-[32px] tracking-[-0.5px] text-[#1D2939] border-b border-[#E8E8E8] pb-4">
                                Request a Live Demo of GuardsPro
                            </h3>
                            <div className="mt-6 lg:mt-8 mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Full Name*</h5>
                                <Input name="fullName" value={formData.fullName} onChange={handleChange} onBlur={handleBlur} placeholder="Full Name" autoComplete="off" className={`w-full ${errors.fullName ? "border border-red-500" : "border border-gray-300"}`} type="text" />
                                {errors.fullName && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.fullName}</p>
                                )}
                            </div>
                            <div className="mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Company*</h5>
                                <Input name="company" value={formData.company} onChange={handleChange} onBlur={handleBlur} placeholder="Company Name" autoComplete="off" className={`w-full ${errors.company ? "border border-red-500" : "border border-gray-300"}`} type="text" />
                                {errors.company && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.company}</p>
                                )}
                            </div>
                            <div className="mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Position*</h5>
                                <Dropdown
                                    name="position"
                                    options={positionOptions}
                                    value={formData.position}
                                    placeholder="Select Position"
                                    onSelect={handleDropdownSelect}
                                    onBlur={handleBlur}
                                    error={Boolean(errors.position)}
                                    btnStyle={getFormDropdownBtnStyle(Boolean(errors.position))}
                                />
                                {errors.position && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.position}</p>
                                )}
                            </div>
                            <div className="mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Email*</h5>
                                <Input name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} placeholder="Email" autoComplete="off" className={`w-full ${errors.email ? "border border-red-500" : "border border-gray-300"}`} type="email" />
                                {errors.email && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.email}</p>
                                )}
                            </div>

                            <div className="mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Phone Number*</h5>
                                <div className="flex gap-3 items-stretch">
                                    <div className="relative flex-shrink-0 min-w-[95px] bg-white border border-gray-300 rounded-lg cursor-pointer focus-within:border-gray-400">
                                        <div className="flex items-center justify-between w-full h-full px-3 py-[10px] pointer-events-none">
                                            <div className="flex items-center gap-2">
                                                <img src={`https://flagcdn.com/w40/${countries.find(c => c.code === formData.countryCode)?.iso || 'us'}.png`} alt="flag" className="w-[22px] h-[15px] rounded-[2px] object-cover" />
                                                <span className="text-[14px] text-[#1D2939] font-medium">{formData.countryCode}</span>
                                            </div>
                                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 1L5 5L9 1" stroke="#1D2939" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        <select name="countryCode" value={formData.countryCode} onChange={handleChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                                            {countries.map((country, index) => (
                                                <option key={index} value={country.code}>
                                                    {country.name} ({country.code})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="flex-1">
                                        <Input name="phone" value={formData.phone} onChange={handleChange} onBlur={handleBlur} placeholder="Phone Number" autoComplete="off" className={`w-full h-full ${errors.phone ? "border border-red-500" : "border border-gray-300"}`} type="text" />
                                    </div>
                                </div>
                                {errors.phone && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.phone}</p>
                                )}
                            </div>

                            <div className="mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Number of Guards*</h5>
                                <Dropdown
                                    name="numberOfGuards"
                                    options={numberOfGuardsOptions}
                                    value={formData.numberOfGuards}
                                    placeholder="Select Number of Guards"
                                    onSelect={handleDropdownSelect}
                                    onBlur={handleBlur}
                                    error={Boolean(errors.numberOfGuards)}
                                    btnStyle={getFormDropdownBtnStyle(Boolean(errors.numberOfGuards))}
                                />
                                {errors.numberOfGuards && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.numberOfGuards}</p>
                                )}
                            </div>
                            <div className="mb-6">
                                <h5 className="jakarta-sans text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#1D2939] mb-2">Message*</h5>
                                <Textarea name="message" value={formData.message} onChange={handleChange} onBlur={handleBlur} autoComplete="off" className={`w-full ${errors.message ? "border border-red-500" : "border border-gray-300"}`} placeholder="Write Message Here..." />
                                {errors.message && (
                                    <p className='text-red-500 text-xs mt-1'>{errors.message}</p>
                                )}
                            </div>
                            <Checkbox label="By clicking submit below, you consent to storing and processing your personal information." checked={formData.consent} onChange={handleCheckbox} />
                            {errors.consent && (
                                <p className='text-red-500 text-xs mt-1'>{errors.consent}</p>
                            )}

                            <div className="mt-8 lg:mt-12">
                                <Button type="submit" disabled={isSubmitting} variant="solid" icon={ArrowRight} iconPosition="right" iconSize="16px" className="w-full !rounded-sm disabled:opacity-60 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Submitting...' : 'Request a Demo'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <FreeTrial />
        </>
    );
};

export default DemoRequest;