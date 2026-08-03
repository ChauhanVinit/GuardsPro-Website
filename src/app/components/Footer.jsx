"use client"
import Image from "next/image";
import talk from "@/assets/images/letsTalk.svg";
import flogo from "@/assets/images/logoDark.svg";
import Link from "next/link";
import facebook from "@/assets/images/fb.svg";
import youtube from "@/assets/images/youtube.svg";
import twitter from "@/assets/images/twitter.svg";
import insta from "@/assets/images/insta.svg";
import linkedin from "@/assets/images/linkedin.svg";
import capterra from "@/assets/images/capterra.png";
import getApp from "@/assets/images/get-app.svg";
import CrowdLogo from "@/assets/images/Crowd-logo.svg";
import ClutchLogo from "@/assets/images/Clutch-logo.svg";
import softwareAdvice from "@/assets/images/software-advice.svg";
import { ArrowDown } from "@/app/data/hugeicons";
import { useState } from "react";

const socialLinks = [
    {
        name: "Facebook", path: "https://facebook.com/guardspro", icon: facebook,
    },
    {
        name: "YouTube", path: "https://www.youtube.com/@guardsprocom?si=D3X5uxH320WZgl03", icon: youtube,
    },
    {
        name: "Twitter", path: "https://twitter.com/guardspro", icon: twitter,
    },
    {
        name: "Instagram", path: "https://www.instagram.com/guardspro_securityguard/", icon: insta,
    },
    {
        name: "LinkedIn", path: "https://linkedin.com/company/guardspro", icon: linkedin,
    },
];

// Unified structured data
const footerGroups = [
    {
        id: "products",
        title: "All Products",
        links: [
            { label: "Operations Dashboard", href: "/guard-tour-system/overview" },
            { label: "Admin Mobile App", href: "/admin-mobile" },
            { label: "Client Web Portal", href: "/client-portal" },
            { label: "Client Mobile App", href: "/client-app" },
            { label: "Guard Web Portal", href: "/guard-web-portal" },
            { label: "Guard Mobile App", href: "/guard-tour-mobile-app" },
        ],
    },
    {
        id: "modules",
        title: "Modules",
        links: [
            { label: "Reporting", href: "/guard-tour-system/reporting" },
            { label: "Scheduler", href: "/guard-tour-system/scheduler" },
            { label: "Payroll", href: "/guard-tour-system/payroll" },
            { label: "GPS Tracking", href: "/guard-tour-system/tracker" },
            { label: "Messenger", href: "/guard-tour-system/messenger" },
            { label: "Visitor Manager", href: "/guard-tour-system/visitor" },
            { label: "Time Clock", href: "/guard-tour-system/timeclock" },
            { label: "Parking Manager", href: "/guard-tour-system/parking" },
            { label: "Invoicer", href: "/guard-tour-system/invoicer" },
            { label: "Analytics", href: "/guard-tour-system/analytics" },
            { label: "Vehicle Patrol", href: "/guard-tour-system/vehicle" },
            { label: "Asset Management", href: "/guard-tour-system/asset-management" },
            { label: "Dispatcher", href: "/guard-tour-system/dispatcher" },
            { label: "DocuSign", href: "/guard-tour-system/docSign" },
        ],
    },
    {
        id: "industries",
        title: "Industries",
        links: [
            { label: "Security Firms", href: "/security-firms" },
            { label: "Corporate Security", href: "/corporate-security" },
            { label: "Healthcare Facilities", href: "/healthcare-facilities" },
            { label: "Government Offices", href: "/government-offices" },
            { label: "Residential Communities", href: "/residential-communities-security" },
            { label: "Campus Security", href: "/campus-security" },
            { label: "Construction Site", href: "/construction-security" },
        ],
    },
    {
        id: "resources",
        title: "Resources",
        links: [
            { label: "FAQ", href: "/faq" },
            { label: "Product Info", href: "/product-info" },
            { label: "Blog", href: "https://blog.guardspro.com/", target: "_blank" },
            { label: "Customer Success", href: "/customer-success" },
            { label: "Integration", href: "/integration" },
        ],
    },
    {
        id: "company",
        title: "Company",
        links: [
            { label: "About Us", href: "/about" },
            // { label: "Features", href: "/features" },
            { label: "Benefits", href: "/guard-tour-system-benefits" },
            { label: "Case Studies", href: "/case-studies" },
            { label: "Pricing", href: "/pricing" },
        ],
    },
    {
        id: "get-in-touch",
        title: "Get in Touch",
        links: [
            { label: "Contact Us", href: "/contact" },
            { label: "View Demo", href: "/demo-request" },
            { label: "Support Center", href: "https://support.guardspro.com/hc/en-us/" },
        ],
    },
];

const reviews = [
    {
        logo: getApp, name: "Get App", rating: "4.8", total: "5",
    },
    {
        logo: softwareAdvice, name: "Software Advice", rating: "4.9", total: "5",
    },
     {
        logo: capterra, name: "Capterra", rating: "4.9", total: "5",
    },
    {
        logo: CrowdLogo, name: "Crowd", rating: "4.8", total: "5",
    },
    {
        logo: ClutchLogo, name: "Clutch", total1: "32 reviews",
    },
];

const policyLinks = [
    { 
        label: "Terms", href: "/terms", 
    },
    { 
        label: "Privacy Policy", href: "/privacy-policy", 
    },
    { 
        label: "Refund Policy", href: "/refund-policy", 
    },
    { 
        label: "Cookies", href: "/cookies", 
    },
];

const footerLable = "GuardsPro is #1 choice for security teams across the globe";

const Footer = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleGroup = (id) => {
        setOpenIndex(openIndex === id ? null : id);
    };

    // Organize groups into 4 unified layout columns
    const footerColumns = [
        [footerGroups[0]],
        [footerGroups[1]],
        [footerGroups[2], footerGroups[3]],
        [footerGroups[4], footerGroups[5]],
    ];

    return (
        <div className="bg-[#FAFAFA] px-4 xs:px-0 py-8 lg:pt-10 lg:pb-[10px] xl:pt-[60px] xl:pb-[0px]">
            <div className="xs:container xl:max-w-[1240px] mx-auto rounded-4xl p-4 sm:p-6 lg:p-10 lg:pb-6">
                <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 sm:gap-10 lg:gap-[60px]">
                    <div className="col-span-1 lg:col-span-3 ">
                        <div className="flex flex-col items-center lg:items-start gap-5">
                            <Image src={flogo} alt="logo" className="w-auto h-[42px] sm:h-[50px]" />
                            <p className="text-[#1A1A1A] text-[14px] pb-4  lg:max-w-[250px] text-center lg:text-left border-b border-[#1A1A1A]/15">GuardsPro is a platform that simplifies security operations for guards, supervisors, and back-office teams.</p>
                        </div>
                        <div className="pt-6 lg:text-left text-center">
                            <h2 className="max-w-fit lg:mx-0 mx-auto relative text-brand uppercase text-[14px] !leading-5 font-bold mb-2 tracking-[1px] sofia-sans pl-2.5 before:absolute before:w-[2px] before:h-2.5 before:bg-[#2944CC] before:left-0 before:top-[5px] before:rounded-full">LET'S CONNECT</h2>
                            <div className="mt-4 inline-flex items-center gap-4">
                                {
                                    socialLinks.map((item, index) => (
                                        <Link href={item.path} target="_blank" key={index} className="group w-[40px] h-[40px] border border-[#E5EAF1] inline-flex items-center justify-center rounded-[11.43px] p-[11.43px] transition-all duration-200 ease-in-out bg-[#FFFFFF] hover:bg-[#2944CC]">
                                            <Image src={item.icon} alt={item.name} className="!w-[40px] !h-[40px] object-contain transition-all duration-200 group-hover:invert group-hover:brightness-0 group-hover:contrast-200"/>
                                        </Link>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-span-1 lg:col-span-8">
                        <div className="grid gap-2 sm:gap-4 lg:gap-6 grid-cols-12 items-start">
                            {footerColumns.map((column, colIdx) => (
                                <div key={colIdx} className="col-span-12 sm:col-span-6 lg:col-span-3 flex flex-col gap-2 sm:gap-4 lg:gap-6">
                                    {column.map((group) => (
                                        <div key={group.id} className="border border-[#E7E9EE] px-4 py-3 rounded-2xl lg:border-none lg:px-0 lg:py-0 lg:rounded-none w-full">
                                            <h2 className="hidden lg:block relative text-brand uppercase text-sm !leading-5 font-bold mb-2 tracking-[1px] sofia-sans pl-2.5 before:absolute before:w-[2px] before:h-2.5 before:bg-[#1F95FF] before:left-0 before:top-[5px] before:rounded-full">
                                                {group.title}
                                            </h2>

                                            <button onClick={() => toggleGroup(group.id)} className="lg:hidden flex items-center justify-between w-full">
                                                <h2 className="jakarta-sans text-sm !leading-[22px] font-bold tracking-[1px] text-primary uppercase text-left">
                                                    {group.title}
                                                </h2>
                                                <span className={`transform transition-transform duration-300 ${openIndex === group.id ? "rotate-180" : "" }`} >
                                                    <ArrowDown size="14px" color="#0C2459" />
                                                </span>
                                            </button>

                                            <div className={`pt-4 sm:pt-5 lg:pt-0 flex flex-col gap-1 ${openIndex === group.id ? 'flex' : 'hidden'} lg:flex`}>
                                                {group.links.map((link, i) => (
                                                    <Link key={i} href={link.href} target={link.target} className="relative block py-1.5 pl-[18px] text-sm text-[#666666] font-semibold hover:text-brand transition-colors before:absolute before:left-0 before:top-[12px] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#E6E6E6] hover:before:bg-brand">
                                                        {link.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="w-full mt-7 lg:mt-10 border-t border-[#1A1A1A26] py-4 flex justify-center">
                    <span className="px-4 py-1.5 rounded-full bg-[#E8F1FF] text-[#0057C2] text-sm font-semibold tracking-[0.5px] jakarta-sans">
                        {footerLable}
                    </span>
                </div>

                <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-center pb-5 border-dark/15">
                    <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
                        {
                            reviews.map((review, index) => (
                                <div key={index} className="w-1/2 sm:w-auto box-border px-3 py-2.5 sm:px-4 sm:py-3 border bg-[#F1F6F8] border-[#F8F5F5] rounded-xl flex items-center gap-3 justify-center">
                                    <Image src={review.logo} alt={review.name} className="h-5 w-auto object-contain" />
                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-warning leading-none">★★★★★</span>
                                        <div className="inline-flex text-[10px] font-semibold jakarta-sans leading-none gap-1">
                                            {review.rating && (
                                                <span className="font-bold">{review.rating}</span>
                                            )}
                                            {review.total && <span className="text-[#475467]">out of {review.total}</span>}
                                            {review.total1 && <span className="text-[#475467]">{review.total1}</span>}
                                            {review.reviews && <span className="text-[#475467]">{review.reviews}</span>}
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div className=" w-full flex flex-wrap gap-3 sm:gap-4 flex-col-reverse lg:flex-row items-center justify-center xs:justify-between pt-5 border-t border-dark/15">
                    <p className="text-[#666666] Figtree text-[13px] font-semibold">© 2026 Copyright GuardsPro</p>
                    <div className="flex items-center gap-x-4 sm:gap-x-6 gap-y-2 flex-wrap lg:justify-end justify-center">
                        {
                            <ul className="flex flex-wrap items-center justify-center lg:justify-end">
                                {
                                policyLinks.map((item) => (
                                    <li key={item.href} className="text-[#333333] sofia-sans text-sm font-semibold flex items-center after:content-['•'] after:mx-3 after:text-gray-400 after:leading-none last:after:hidden">
                                        <a href={item.href} className="no-underline text-[#333333] Figtree text-[13px] font-semibold">
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;