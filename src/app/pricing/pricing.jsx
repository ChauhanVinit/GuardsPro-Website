"use client"
import React, { useState } from "react";
import Image from 'next/image'
import BannerBg from '../../assets/images/gwpHeroBg.png'
import star from '@/assets/images/StarsGreen.svg'
import pricingImg from '@/assets/images/pricing-Image.png'
import Professional from '@/assets/images/Professional-Icon.svg'
import Advanced from '@/assets/images/Advanced-Icon.svg'
import Essential from '@/assets/images/Essential-Icon.svg'
import information from '@/assets/images/information.svg'
import Tick from '@/assets/images/Tick-02.svg'
import backgroundImgA from '@/assets/images/Professional-Bg-01.svg'
import backgroundImgB from '@/assets/images/Professional-Bg-02.svg'
import backgroundImgC from '@/assets/images/Professional-Bg-03.svg'
import cancel from '@/assets/images/cancel-02.svg'
import { ArrowRight } from '../data/hugeicons'
import Tag from "../utils/Tag";
import FreeTrial from '../components/HomeComponents/FreeTrial';
import Link from "next/link";
import Button from "../utils/Button";
import Scheduler from '@/assets/images/Pricing/Pricing-Scheduler.avif'
import Payroll from '@/assets/images/Pricing/Pricing-Payroll.avif'
import Dispatcher from '@/assets/images/Pricing/Pricing-Dispatcher.avif'
import VisitorManager from '@/assets/images/Pricing/Pricing-Visitor-Manager.avif'
import VehiclePatrol from '@/assets/images/Pricing/Pricing-Vehicle-Patrol.avif'
import Invoicer from '@/assets/images/Pricing/Pricing-Invoicer.avif'
import ParkingManager from '@/assets/images/Pricing/Pricing-Parking-Manager.avif'
import AssetManagement from '@/assets/images/Pricing/Pricing-Asset-Management.avif'
import DocSign from '@/assets/images/Pricing/Pricing-DocSign.avif'

const plans = [
    {
        title: "Essential",
        description: "Ideal for freelancers and contractors just starting out.",
        users: "Starts at $15 for 3 Users",
        image: Essential,
        upgradeText: "Upgrade to Essential",
        features: [
            "Dashboard",
            "Activity",
            "Clients",
            "Security team",
            "Time clock",
            "Reporting",
            "GPS live tracking",
        ],
        tooltip: [
            "Monitor live activity, tracking, reports, and workforce operations in one place",
            "Track real-time guard activity and operational updates",
            "Manage client details, sites, and contacts in one place",
            "Organize guard profiles, roles, and assignments easily",
            "Let guards clock in and out from assigned sites",
            "Generate detailed custom reports for incidents, patrols, and activities",
            "Monitor guard locations in real time during shifts",
        ],
        monthly: {
            price: 5,
            startingPrice: 35,
        },
        annual: {
            price: 4.25,
            startingPrice: 35,
        },
    },
    {
        title: "Advanced",
        description: "Perfect for small to medium size security companies.",
        users: "Starts at $24 for 3 Users",
        image: Advanced,
        upgradeText: "Upgrade to Advanced",
        features: [
            "Dashboard",
            "Activity",
            "Clients",
            "Security team",
            "Time clock",
            "Reporting",
            "GPS live tracking",
            "GPS tracker plus",
            "GPS tracking history",
            "Geofence",
            "Messenger",
        ],
        tooltip: [
            "Monitor live activity, tracking, reports, and workforce operations in one place",
            "Track real-time guard activity and operational updates",
            "Manage client details, sites, and contacts in one place",
            "Organize guard profiles, roles, and assignments easily",
            "Let guards clock in and out from assigned sites",
            "Generate detailed custom reports for incidents, patrols, and activities",
            "Monitor guard locations in real time during shifts",
            "Access enhanced GPS tracking and movement visibility tools",
            "Review past guard locations and movement records anytime",
            "Set virtual boundaries and receive entry or exit alerts",
            "Communicate securely with guards and team members instantly",
        ],
        monthly: {
            price: 8,
            startingPrice: 70,
        },
        annual: {
            price:  6.80,
            startingPrice: 70,
        },
    },
    {
        title: "Professional",
        description: "A great choice for security companies that have multiple clients.",
        users: "Starts at $30 for 3 Users",
        image: Professional,
        upgradeText: "Upgrade to Professional",
        features: [
            "Dashboard",
            "Activity",
            "Clients",
            "Security team",
            "Time clock",
            "Reporting",
            "GPS live tracking",
            "GPS tracker plus",
            "GPS tracking history",
            "geofence",
            "Site tours",
            "Profile custom fields",
            "Auto email reports",
            "Integrations",
            "Tasks",
            "Checklists",
        ],
        tooltip: [
            "Monitor live activity, tracking, reports, and workforce operations in one place",
            "Track real-time guard activity and operational updates",
            "Manage client details, sites, and contacts in one place",
            "Organize guard profiles, roles, and assignments easily",
            "Let guards clock in and out from assigned sites",
            "Generate detailed custom reports for incidents, patrols, and activities",
            "Monitor guard locations in real time during shifts",
            "Access enhanced GPS tracking and movement visibility tools",
            "Review past guard locations and movement records anytime",
            "Set virtual boundaries and receive entry or exit alerts",
            "Track patrol tours and checkpoint completion in real time",
            "Add custom fields for company-specific guard information",
            "Automatically send reports and updates to clients or managers",
            "Connect GuardsPro with your existing business tools and platforms",
            "Assign and manage daily tasks for guards and supervisors",
            "Create checklists to ensure site procedures are completed properly",
        ],
        monthly: {
            price: 10,
            startingPrice: 130,
        },
        annual: {
            price: 8.50,
            startingPrice: 130,
        },
    },
];

const coreFeatures = [
    {
        title: 'Client profiles',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Store and manage all client information centrally",
    },
    {
        title: 'Post Site Profiles',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Organize site details, locations, and assignments easily",
    },
    {
        title: 'Security Guard',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Manage guard profiles, schedules, and workforce records",
    },
    {
        title: 'Back Office Team',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Control admin and office staff access and roles",
    },
    {
        title: 'System Activities',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Monitor real-time system and user activities",
    },
    {
        title: 'Time Logs',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Track guard work hours and activity logs accurately",
    },
    {
        title: 'Time Cards',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "View and manage employee timesheets digitally",
    },
    {
        title: 'Manage Breaks',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Track and manage guard break times efficiently",
    },
    {
        title: 'General Reports',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Generate operational and workforce activity reports",
    },
    {
        title: 'Incident Reports ',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Record and manage security incidents digitally",
    },
    {
        title: 'Standard Reports',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Access ready-made report templates for daily operations",
    },
    {
        title: 'Custom Reports',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Create customized reports tailored to your workflow",
    },
    {
        title: 'Report Logs',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Keep complete records of submitted reports and updates",
    },
    {
        title: 'Time Clock reports',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Review guard clock-in and clock-out records easily",
    },
    {
        title: 'Manually Email Reports',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Send reports directly to clients or managers anytime",
    },
    {
        title: 'Automatically Email Reports',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Schedule reports to send automatically via email",
    },
    {
        title: 'Profile Custom Fields',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Add custom fields to employee or client profiles",
    },
    {
        title: 'Export Reports',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Download reports for sharing, storage, or auditing",
    },
    {
        title: 'GPS Live Tracking (dashboard)',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Monitor guard locations live from the dashboard",
    },
    {
        title: 'GPS Tracking History',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Review past guard movement and location history",
    },
    {
        title: 'Messenger',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Communicate securely with guards and team members instantly",
    },
    {
        title: 'Analytics',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Access operational insights and workforce performance data",
    },
    {
        title: 'Geofence ',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Create virtual boundaries for location-based monitoring and alerts",
    },
    {
        title: 'Geofence Based Time Clock',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Automate clock-ins and outs using geofence zones",
    },
    {
        title: 'Tasks',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Assign and monitor guard tasks in real time",
    },
    {
        title: 'Reminders',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Send reminders for tasks, shifts, or important actions",
    },
    {
        title: 'Site Tours',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Track patrol tours and checkpoint completion digitally",
    },
    {
        title: 'Checklists',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Create checklists to ensure duties are completed properly",
    },
    {
        title: 'Post Orders',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Store and access site-specific guard instructions easily",
    },
    {
        title: 'Policies & Docs',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Manage company documents, SOPs, and policies securely",
    },
    {
        title: 'Client Portal Web Access',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Give clients secure access through the web portal",
    },
    {
        title: 'Client Portal Mobile App ',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Allow clients to access updates through mobile apps",
    },
    {
        title: 'System Logs',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Maintain detailed records of all system actions and events",
    },
    {
        title: 'Login History ',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Track user login activity and account access history",
    },
    {
        title: 'Custom User Access Level',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Set role-based permissions for different users",
    },
    {
        title: 'Integrations',
        essential: false,
        advanced: false,
        professional: true,
        tooltip: "Connect GuardsPro with third-party tools and platforms",
    },
    {
        title: 'Cloud Files Storage',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Store documents and files securely in the cloud",
    },
    {
        title: 'Cloud Notes',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Save and manage notes accessible across your organization",
    },
    {
        title: 'Manage Contacts',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Organize contacts for clients, guards, and staff centrally",
    },
    {
        title: 'Assign Skills',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Assign guard skills for smarter workforce deployment",
    },
    {
        title: 'Assign Departments',
        essential: false,
        advanced: true,
        professional: true,
        tooltip: "Categorize employees by departments or operational teams",
    },
    {
        title: 'Categorize Profiles',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Organize profiles with custom categories and tags",
    },
    {
        title: 'Import Bulk Data ',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Upload large amounts of data quickly and easily",
    },
    {
        title: 'Export Bulk Data',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Export system data for backups or external use",
    },
    {
        title: 'Work Availability',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Track guard availability for smarter scheduling decisions",
    },
    {
        title: 'Manage License',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Store and manage guard licenses and expiry details",
    },
    {
        title: 'Custom Settings',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Configure system settings to match your operations",
    },
    {
        title: 'Low Battery Alerts',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Receive alerts when guard device battery is low",
    },
    {
        title: 'Idle Alerts',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Detect inactive guards or devices during active shifts",
    },
    {
        title: 'In-App Check-In/Out',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Enable guards to check in and out through the app",
    },
    {
        title: 'Email Notifications',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Receive important updates and alerts via email",
    },
    {
        title: 'SMS Notifications',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Send and receive alerts through SMS notifications",
    },
    {
        title: '24/7 Multi Language Support',
        essential: true,
        advanced: true,
        professional: true,
        tooltip: "Access round-the-clock support in multiple languages",
    },
]

const addOnModules = [
    {
        title: "Scheduler",
        image: Scheduler,
        description: "Plan and manage guard shifts quickly with reusable templates, instant updates, and attendance tracking. Prevent overlaps and keep operations steady.",
        features: [
            "Create shifts using templates",
            "Update schedules instantly",
            "Assign guards by site",
            "Avoid shift overlaps",
        ],
        price: "0.7",
        unit: "per user",
        pathName:"/guard-tour-system/scheduler"
    },
    {
        title: "Payroll",
        image: Payroll,
        description: "Automate payroll calculations for wages, overtime, and bonuses with accuracy. Reduce manual effort and access detailed reports when needed.",
        features: [
            "Calculate wages and overtime",
            "Include bonuses and adjustments",
            "Generate detailed payroll reports",
            "Maintain secure payroll records",
        ],
        price: "1.4",
        unit: "per user",
        pathName:"/guard-tour-system/payroll"
    },
    {
        title: "Dispatcher",
        image: Dispatcher,
        description: "Manage incoming requests from multiple client sites and assign guards quickly from one place.",
        features: [
            "Log and manage dispatch calls",
            "Assign guards to incidents quickly",
            "Monitor active requests live",
            "Update call status in real time",
        ],
        price: "0.7",
        unit: "per user",
        pathName:"/guard-tour-system/dispatcher"
    },
    {
        title: "Visitor Manager",
        image: VisitorManager,
        description: "Maintain a complete digital record of visitors and vehicles across post sites with structured logs and controlled data access.",
        features: [
            "Create and manage visitor profiles",
            "Maintain detailed vehicle records",
            "Access comprehensive entry logs",
            "Ensure secure data handling",
        ],
        price: "1.4",
        unit: "per user",
         pathName:"/guard-tour-system/visitor"
    },
    {
        title: "Vehicle Patrol",
        image: VehiclePatrol,
        description: "Plan and oversee vehicle patrol operations with better route control, efficient coverage, and quicker incident response.",
        features: [
            "Maintain complete patrol oversight",
            "Create and customize patrol routes",
            "Monitor patrol movement with GPS",
            "Schedule site patrol checkpoints",
        ],
        price: "1.4",
        unit: "per user",
         pathName:"/guard-tour-system/vehicle"
    },
    {
        title: "Invoicer",
        image: Invoicer,
        description: "Create, convert, and manage estimates and invoices while tracking delivery and payment status in one place.",
        features: [
            "Create and manage detailed estimates",
            "Generate professional invoices quickly",
            "Send invoices and estimates via email",
            "Track and record payment status",
        ],
        price: "0.7",
        unit: "per user",
         pathName:"/guard-tour-system/invoicer"
    },
    {
        title: "Parking Manager",
        image: ParkingManager,
        description: "Organize and oversee parking areas, vehicles, and contacts from one place to maintain smooth operations.",
        features: [
            "Manage multiple parking areas and lots",
            "Add contact and vehicle records",
            "Define and manage incident categories",
            "Review parking incident reports",
        ],
        price: "1.4",
        unit: "per user",
         pathName:"/guard-tour-system/parking"
    },
    {
        title: "Asset Management",
        image: AssetManagement,
        description: "Maintain complete control over assets across sites with structured records, timely updates, and easy access for your entire team.",
        features: [
            "Receive instant asset status updates",
            "Make informed asset decisions quickly",
            "Simplify asset tracking workflows",
            "Improve overall asset utilization",
        ],
        price: "0.7",
        unit: "per user",
        pathName:"/guard-tour-system/asset-management"
    },
    {
        title: "DocuSign",
        image: DocSign,
        description: "Handle document signing and approvals digitally with secure access, faster turnaround, and clear status tracking across teams.",
        features: [
            "Send documents for signature quickly",
            "Track signing status in real time",
            "Store signed documents securely",
            "Speed up approval workflows",
        ],
        price: "1.4",
        unit: "per user",
        pathName:"/guard-tour-system/docSign"
    },
];


const Pricing = () => {
    const [active, setActive] = useState("Annually");

    return (
        <>
            <div className='relative overflow-hidden pt-28 xl:pt-[142px] pb-10 xl:pb-16 2xl:pb-[84px]  after:absolute after:bottom-0 after:left-0 after:w-full after:h-13 after:bg-gradient-to-t after:from-white after:to-transparent after:z-10'>
                <div className="absolute top-0 left-0 w-full h-1/2 z-10">
                    <Image src={BannerBg} alt="Background Image" className="w-full h-full object-cover object-center"/>
                </div>
                <div className='w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 2xl:gap-14'>
                    <div className='col-span-1 lg:col-span-12 text-center lg:text-center'>
                        <span className='text-base font-semibold bg-gradient-to-r from-[#CDFFC9]/30 to-[#F1FEEA]/30 border border-[#2BFF51]/30 text-[#009933] mb-4 px-4 py-2 rounded-full inline-flex items-center gap-2 capitalize'>
                            <Image src={star} alt="heroStars" className='w-6 h-6' />
                            Cloud based Security guard platform 
                        </span>
                        <h1 className="mt-4 text-[32px] lg:text-[56px] leading-[40px] lg:leading-[64px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center mb-8">Pick the Best Plan for Your Security Team</h1>
                        <div className="hidden w-fit lg:flex items-center gap-2 bg-white p-1 border border-[#E8E8E8] rounded-full mx-auto">

                            <button onClick={() => setActive("Annually")}
                                className={` cursor-pointer p-3 rounded-full inline-flex items-center gap-2.5 text-base 2xl:text-lg font-semibold transition ${active === "Annually"
                                    ? "bg-[#0057C2] text-white"
                                    : "bg-white text-[#1A1A1A]"
                                    }`}>
                                Annually
                                <span className="px-2 bg-[#CCEBD6] text-sm text-[#1A1A1A] py-[3px] rounded-full">
                                    Save up to 15%
                                </span>
                            </button>

                            <button onClick={() => setActive("Monthly")} className={`cursor-pointer p-3 rounded-full text-base 2xl:text-lg font-semibold transition ${active === "Monthly"
                                    ? "bg-[#0057C2] text-white"
                                    : "bg-white text-[#1A1A1A]"
                                    }`}>
                                Monthly
                            </button>
                        </div>
                    </div>
                    
                </div>

                <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto relative top-[60px] z-20  grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-8 mb-10 xl:mb-16 2xl:mb-[100px] ">
                    {plans.map((plan, idx) => {
                        const planPrice = active === "Monthly" ? plan.monthly.price : plan.annual.price;
                        const planStartingPrice = active === "Monthly" ? plan.monthly.startingPrice : plan.annual.startingPrice;

                        return (
                            <div
                                key={idx} className="relative col-span-1 lg:col-span-4 max-w-[391px] mx-auto">
                                {
                                    idx === 2 &&
                                    <div className="absolute -top-[22px] w-[201px] left-1/2 -translate-x-1/2 z-40 text-center px-[17px] py-[10px] bg-[linear-gradient(92.13deg,#1F95FF_5.81%,#3D5DFF_96.99%)] rounded-[16px] border-2 border-[#FFFFFF] flex items-center justify-center gap-[10px]">
                                        <p className="text-[16px] leading-[24px] tracking-[-0.5px] font-semibold text-[#FFFFFF]">Recommended for you</p>
                                    </div>
                                }

                                <div className={`relative z-30 shadow-[3.75px 11px 18px 0px #175BDB1A] rounded-[32px] gap-[32px] overflow-hidden p-[32px] bg-white border ${idx === 1 ? 'border-[#EFEFEF]' : idx === 2 ? 'border-[#1F95FF] !bg-[#FFFFFF]' : '!border-none '}`}>
                                    {
                                        idx === 2 &&
                                        <>
                                            <Image src={backgroundImgA} className="absolute right-0 top-0 opacity-40" alt="Background Image A"/>
                                            <Image src={backgroundImgB} className="absolute left-0 top-0 opacity-40" alt="Background Image B"/>
                                        </>
                                    }

                                    <div className="relative">
                                        <Image src={plan.image} className="w-10 h-10" alt={plan.title} />
                                        <h3 className="mt-5 mb-3 text-[24px] leading-[32px] font-semibold tracking-[-0.5px] text-[#1A1A1A]">{plan.title}</h3>
                                        <p className="text-[16px] leading-[24px] tracking-[0px] font-normal text-[#666666]">{plan.description}</p>
                                        <div className="flex items-center gap-4 mt-6 mb-2">
                                            <h2 className="text-[32px] leading-[40px] tracking-[-1px] font-semibold text-[#1A1A1A]">${planPrice}</h2>
                                            <h5 className="text-[16px] leading-[24px] tracking-[-0.5px] font-semibold text-[#333333]">/ user/month</h5>
                                        </div>
                                        <h4 className="text-[18px] leading-[28px] tracking-[0] font-semibold text-[#333333] mb-8">
                                            {plan.users}
                                        </h4>
                                    
                                        <Link href={'https://app.guardspro.com/register'} className="w-full block">
                                            <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full flex items-center justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] md:text-[17px] border border-[#B4BBCC] hover:text-white hover:bg-[#1F3399]">
                                                <span className="w-full text-left">
                                                    {plan.upgradeText}
                                                </span>
                                            </Button>
                                        </Link>

                                        <div className="w-full h-[1px] bg-[#B9CBF3] my-6"></div>

                                        <div className="flex flex-col gap-1">
                                            {plan.features.map((feature, i) => (
                                                <div key={i} className="flex items-center justify-between py-2">
                                                
                                                    <div className="flex items-center gap-5">
                                                        <Image src={Tick} className="w-5 h-5" alt="Tick" />
                                                        <h5 className="text-[16px] leading-[24px] tracking-[-0.5px] font-semibold text-[#1A1A1A] capitalize">
                                                            {feature}
                                                        </h5>
                                                    </div>

                                                    {/* Tooltip Wrapper */}
                                                    <div className="relative group">
                                                        <Image src={information} className="w-4 h-4 cursor-pointer" alt="information" />

                                                        {/* Tooltip */}
                                                        {plan.tooltip?.[i] && (
                                                            <div className="absolute right-0 bottom-full mb-2 w-64 p-3 rounded-lg 
                                                                bg-[#1A1A1A] text-white text-[12px] leading-[16px] 
                                                                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                                                                transition-all duration-200 z-50 shadow-lg">
                                                                {plan.tooltip[i]}
                                                            </div>
                                                        )}
                                                    </div>

                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto py-10 xl:py-16 2xl:py-[100px]">
                <div className="grid grid-cols-1 lg:grid-cols-11 gap-10 lg:gap-4 mb-10 lg:mb-6">
                    <div className="col-span-1 lg:col-span-3 text-center lg:text-left">
                        <Tag title={'Features'} />
                        <h2 className="text-[32px] leading-[40px] tracking-[-1px] font-semibold text-[#2944CC] mt-4">Compare Plans</h2>
                        <p className="mt-3 text-[16px] leading-[28px] tracking-[0px] font-normal text-[#344054] lg:max-w-[280px]">Find the subscription that makes the most sense for you or your team.</p>
                    </div>
                    <div className="col-span-1 lg:col-span-8 grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-5">
                        {
                            plans.map((plan, idx) => (
                                <div key={idx} className={`relative col-span-1 lg:col-span-4 max-w-[286px] mx-auto overflow-hidden p-4 xl:p-5  rounded-2xl border  ${idx === 2 ? 'border-[#1F95FF]' : 'border-[#EAECF0]'}`}>
                                    {
                                        idx === 2 &&
                                        <>
                                            <div className="absolute right-2.5 top-2.5  text-center px-3 py-2 bg-[#1F95FF] z-[99] rounded-[12px] border border-white">
                                                <p className="text-[14px] leading-[20px] tracking-[0px] font-semibold text-[#FFFFFF]">Recommended for you</p>
                                            </div>
                                            <Image src={backgroundImgC} className="absolute right-0 bottom-0 z-[51]  h-full " alt="Background Image C" />

                                            <div className="absolute rounded-full h-[40dvw] w-[40dvw] top-0 right-0 bg-[#f5f8ff] z-50 hidden lg:block"></div>
                                        </>
                                    }
                                    <div className="relative z-[60]">
                                        <Image src={plan.image} className="w-[35px] h-[35px]" alt={plan.title} />
                                        <h3 className="mt-4 mb-3 text-[24px] leading-[32px] tracking-[-0.5px] font-semibold text-[#1A1A1A] capitalize">{plan.title}</h3>
                                        <p className="text-[14px] leading-[20px] tracking-[0px] font-normal text-[#666666]">{plan.description}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <div className="w-full overflow-x-auto">
                    <div className="px-6 py-[22px] border-t border-x border-[#EAECF0] rounded-t-2xl">
                        <h3 className="jakarta-sans text-[20px] leading-[28px] tracking-[-0.5px] font-semibold text-[#1D2939]">Core Features</h3>
                    </div>
                    {coreFeatures.map((item, idx) => {
                        const isHumanEven = (idx + 1) % 2 === 0;
                        return (
                            <div key={idx} className={`w-full flex border-t border-x last:border-b last:rounded-b-2xl border-[#EAECF0]  ${isHumanEven ? 'bg-[#F8FBFF]' : 'bg-transparent'}`}>
                                <div className="md:w-1/3 w-full inline-flex items-center md:gap-4 gap-2 md:px-4 px-1.5 md:py-6 py-3 border-r border-[#EAECF0]">
    
                                    

                                    <h4 className="text-[16px] leading-[24px] tracking-[-0.5px] font-semibold text-[#1A1A1A] capitalize">
                                        {item.title}
                                    </h4>

                                    {/* Tooltip Wrapper */}
                                    <div className="relative group flex items-center">
                                        <Image src={information} alt="information" className="md:w-4 md:h-4 w-3.5 h-3.5 cursor-pointer"/>

                                        {/* Tooltip */}
                                        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 w-max max-w-[200px] 
                                            opacity-0 group-hover:opacity-100 transition-opacity duration-200
                                            bg-black text-white text-xs rounded-md px-3 py-2 z-50 shadow-lg">
                                            {item.tooltip}
                                        </div>
                                    </div>

                                </div>

                                <div className="md:w-1/3 w-12 flex justify-center items-center md:px-4 px-1.5 md:py-6 py-3 border-r border-[#EAECF0]">
                                    {item.essential ? <Image src={Tick} className="md:w-5 w-4 md:h-5 h-4" alt="Tick" /> : <Image src={cancel} className="md:w-5 w-4 md:h-5 h-4" alt="cancel" />}
                                </div>

                                <div className="md:w-1/3 w-12 flex justify-center items-center md:px-4 px-1.5 md:py-6 py-3 border-r border-[#EAECF0]">
                                    {item.advanced ? <Image src={Tick} className="md:w-5 w-4 md:h-5 h-4" alt="Tick" /> : <Image src={cancel} alt="cancel" className="md:w-5 w-4 md:h-5 h-4" />}
                                </div>

                                <div className="md:w-1/3 w-12 flex justify-center items-center md:px-4 px-1.5 md:py-6 py-3">
                                    {item.professional ? <Image src={Tick} className="md:w-5 w-4 md:h-5 h-4" alt="Tick" /> : <Image src={cancel} className="md:w-5 w-4 md:h-5 h-4" alt="cancel" />}
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

            <div className="w-full px-4 md:px-0 py-10 xl:py-16 2xl:py-[100px] bg-[#F0F7FF]">
                <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px]  mx-auto">
                    <div className="text-center">
                        <Tag title={'Feature-Rich Add-On Modules'} />
                        <h2 className="mt-4 text-[28px] lg:text-[40px] leading-[36px] lg:leading-[48px] tracking-[-1px] text-[#1A1A1A] font-semibold font-[600] capitalize text-center">Expand System Capabilities</h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 xl:mt-12 2xl:mt-[60px]">
                        {addOnModules.map((item, idx) => (
                            <div key={idx} className="col-span-1 lg:col-span-6 p-8 gap-4 rounded-[32px] bg-white flex flex-col h-full">
                                <h3 className="text-[24px] leading-[32px] tracking-[-0.5px] text-[#1D2939] font-semibold mb-4">
                                    {item.title}
                                </h3>
                                <Image src={item.image} alt={item.title} className="w-full"/>
                                <p className="mt-6 mb-4 text-[18px] leading-[32px] tracking-[0] font-normal text-[#344054]">
                                    {item.description}
                                </p>

                                <div className="flex flex-col sm:flex-row sm:items-end gap-4 justify-between mb-6">
                                    <ul className="list-disc pl-4">
                                        {item.features.map((f, i) => (
                                            <li key={i} className="text-[18px] leading-[28px] tracking-[0] font-semibold text-[#1A1A1A]">
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="flex items-center gap-4">
                                        <h4 className="text-[40px] leading-[48px] tracking-[-1px] font-semibold text-[#2944CC]">
                                            <span className="text-[24px] leading-[130%] tracking-[0] font-semibold text-[#2944CC]">$</span>
                                            {item.price}
                                        </h4>
                                        <div>
                                            <p className="text-[14px] leading-[20px] tracking-[0] font-normal text-[#666666]">
                                                / monthly
                                            </p>
                                            <p className="font-semibold text-[16px] leading-[24px] tracking-[-0.5px] text-[#344054]">
                                                {item.unit}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <Link href={item.pathName} className="w-full mt-auto">
                                    <Button variant="outline" icon={ArrowRight} iconSize="16px" iconPosition="right" className="w-full !flex !items-center !justify-between px-6 py-3.5 rounded-full text-[#1D2939] text-[16px] border border-[#D0D5DD] hover:text-white hover:bg-[#0C2459]">
                                        <span className="w-full text-left">
                                            Learn More
                                        </span>
                                    </Button>
                                </Link>

                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <FreeTrial />
        </>
    )
}

export default Pricing