import AmInvoice from '@/assets/images/Asset-Guard-Accountability.svg'
import AmMultiple from '@/assets/images/Asset-Losses.svg'
import Amsoftware from '@/assets/images/Asset-Equipment.svg'
import heroImage from '@/assets/images/BOD/Assest-Management/Asset-Management-update.avif'
import Ecosystem from '@/assets/images/BOD/Assest-Management/Asset-Availability-Movement.avif'
import LifecycleTracking from '@/assets/images/BOD/Assest-Management/Assets-Confidence.avif'
import ProactiveMaintenance from '@/assets/images/BOD/Assest-Management/Asset-Purchase-Orders.avif'
import InvicerGuard from '@/assets/images/Invoicer-guard.svg'

import TailoredReports from '@/assets/images/Asset-Overview.svg'
import ReportCreation from '@/assets/images/Asset-Activity-Logs.svg'
import LiveData from '@/assets/images/Asset-Equipment-control.svg'


const data = {
    metaTitle: "Security Asset Management System | Security Guard Management Platform | GuardsPro",
    metaDescription: "Track uniforms, devices, and security equipment with a centralized asset management system.",
    keywords: [
        "Asset Management",
        "Security Assets",
        "GuardsPro Asset Management",
        "Asset Management System",
        "GuardsPro",
    ],
    abstract: "Tool for managing and tracking security assets.",

    hero: {
        title: "Gain Complete Control Over Security Assets With GuardsPro",
        imageSrc: heroImage,
        highlightWord: '',
        description: "Track, assign, maintain, and replenish guard equipment from one centralized dashboard. Get real-time visibility into asset usage and availability to reduce losses, improve accountability, and keep every site fully equipped.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: AmMultiple,
            title: <>Prevent asset loss & <br /> misuse</>
        },
        {
            id: 2,
            icon: AmInvoice,
            title: 'Improve guard accountability'
        },
        {
            id: 3,
            icon: Amsoftware,
            title: 'Maintain equipment readiness'
        },
        ],
    },
    matricDashboard: {
        title: "Real-Time Metric Dashboard",
        description: "Everything you need to know about your fleet at a single glance.",
        contents: [
            {
                type: "active",
                label: "Active",
                value: 206,
                change: "+13% vs last week",
                status: "positive",
            },
            {
                type: "checkedIn",
                label: "Checked In",
                value: 102,
                change: "+12% vs last week",
                status: "negative",
            },
            {
                type: "checkedOut",
                label: "Checked Out",
                value: 32,
                change: "4.3%",
                status: "positive",
            },
            {
                type: "inRepair",
                label: "In Repair",
                value: 63,
                change: "1.5%",
                status: "positive",
            },
            {
                type: "overdue",
                label: "Overdue",
                value: 29,
                tag: "High",
            },
            {
                type: "missing",
                label: "Missing",
                value: 82,
                change: "1.5%",
                status: "positive",
            },
            {
                type: "totalValue",
                label: "Total Value",
                value: "",
                tag: "Healthy",
            },
        ],
    },

    AssetSection: {
        mediaContentData: [
        {
            id: 1,
            title: "Bring Complete Transparency Into Asset Availability and Movement",
            description: "Gain a real-time overview of all assets across guards and post sites. From radios and body cameras to vehicles and weapons, GuardsPro Asset Management ensures complete visibility into where equipment is, who’s using it, and what condition it’s in.",
            image: Ecosystem,
            bulletPoints: 
            [
                'View active, checked-in, checked-out, and lost assets', 
                'Monitor assets under maintenance or overdue for return', 
                'Track total asset value with built-in stat boxes'
            ],
        },
        {
            id: 2,
            title: "Assign, Track, and Maintain Assets with Clear Ownership and History",
            description: "Easily manage individual assets with detailed profiles that capture every critical detail—from assignment history to repair costs. Assign equipment to guards or post sites while maintaining a complete custody and status trail.",
            image: LifecycleTracking,
            bulletPoints: 
            [
                'Assign assets to guards or locations seamlessly', 
                'Track check-ins, check-outs, and returns', 
                'Maintain repair logs and maintenance history'
            ],
        },
        {
            id: 3,
            title: "Manage Inventory, Vendors, and Purchase Orders in One Unified System",
            description: "Keep inventory levels controlled and restocking on time without manual follow-ups. Track stock in hand, set reorder levels, manage vendors, and create purchase orders from one system—while maintaining accurate stock records and avoiding shortages or overstocking.",
            image: ProactiveMaintenance,
            bulletPoints: 
            [
                'Monitor stock levels and reorder thresholds', 
                'Manage vendors and asset categories centrally', 
                'Create and track purchase orders with delivery details'
            ],
        },],
    },

    actionableIntelligence: {
        heading: "Empower Your Team With Actionable Asset Intelligence",
        benefitsData: [{
            id: 1,
            icon: TailoredReports,
            title: 'Real-Time Asset Overview',
            description: 'Access instant insights into asset availability, overdue returns, maintenance status, and total asset value across all sites.'
        },
        {
            id: 2,
            icon: ReportCreation,
            title: 'Complete Asset Activity Logs',
            description: 'Track every asset interaction—assignments, returns, repairs, and losses—for clear accountability and audit readiness.'
        },
        {
            id: 3,
            icon: LiveData,
            title: 'Centralized Equipment Control',
            description: 'Manage assets, inventory, vendors, and purchase orders from a single platform—fully integrated with GuardsPro operations.'
        },

        ],
    },

    assetSimplicity: {
        title: "Simplicity in Motion",
        items: [
            {
                id: 1,
                title: "Assign",
                description: "Instantly assign assets to personnel with mobile check-outs and digital signatures.",
            },
            {
                id: 2,
                title: "Track",
                description: "Monitor real-time status, locations, and usage cycles through the dashboard.",
            },
            {
                id: 3,
                title: "Maintain",
                description: "Keep gear in service with automated maintenance workflows and history logs.",
            },
        ],
    },

    customerTestimonial: {
        image: InvicerGuard,
        quote: 'From tracking guards to managing reports, GuardsPro has simplified everything for us. The improved visibility and accuracy have strengthened both internal accountability and client confidence.',
        name: 'Derrick J.',
        org: 'Frontline Security Solutions',
    },

}

export default data