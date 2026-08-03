import Quote from '@/assets/images/Quote-New-Icon.svg'
import quoteIcon from "@/assets/images/Quote-02.svg";

import ArmourCasestudy from '@/assets/images/Case-Studies/Steadfast-Banner.avif'

import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'
import Guardexlogo from "@/assets/images/Guard-ex-logo.svg"

import SteadFast from "@/assets/images/SteadFast-Logo.svg"

import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"
import SteadfastLogo from "@/assets/images/Steadfast-CaseStudy-Logo.svg"


export const hero = {
    badge: "Case Study of",
    company: {
        logo: SteadFast,
    },
    title: "How Steadfast Alliance Inc Strengthens Accountability with GuardsPro",
    details: [
        {
            icon: ArmourBuilding,
            label: "Industry",
            Description: "Private Security Services",
        },
        {
            icon: ArmourLocation,
            label: "Location",
            Description: "Canada",
        },
        {
            icon: ArmourUsergroup,
            label: "Size",
            Description: "Security Guard Operations",
        },
        {
            icon: ArmourAgreement,
            label: "GuardsPro",
            Description: "Users since 2018",
        },
    ],
    bannerImage: ArmourCasestudy,

    sidebarCard: {
        image: SidebarBottom,
        buttons: [
            {
                label: "Sign up For Free",
                link: "https://app.guardspro.com/register",
                variant: "primary",
            },
            {
                label: "View Demo",
                link: "/demo-request",
                variant: "secondary",
            },
        ],
    },
};
    

export const sections = [
    {
        id: "background",
        title: "Background",
        paragraphs: [
            "Steadfast Alliance Inc is a security services company focused on delivering dependable on site protection while maintaining strong operational oversight.",
            "With guards deployed across multiple locations, the organization prioritizes accurate tracking, clear documentation, and timely communication with clients.",
            "As operations expanded, leadership identified the need for a centralized security management platform to streamline daily workflows, improve field accountability, and reduce administrative burden.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
            "Before implementing GuardsPro, tracking guard locations, shift hours, and patrol activity relied on manual processes and disconnected tools.",
            "Time tracking and report writing were time consuming, and operational data was often spread across multiple systems.",
            "Sharing reports with clients introduced delays and required constant follow ups, making it difficult to maintain consistent transparency.",
            "The team needed a more efficient way to centralize information, improve visibility, and ensure stakeholders had timely access to accurate operational data.",
        ],
        testimonal : {
            quote: Quote,
            info: "We were spending too much time trying to piece together shift data and patrol information from different sources. It made oversight harder than it needed to be.",
            name: "Joel M.",
            subname: "Operation Manager, Midwest Protection",
            logo: SteadfastLogo,
        },
    },
    {
        id: "solution",
        title: "The Solution",
        paragraphs: [
            "Steadfast Alliance implemented GuardsPro to centralize time tracking, patrol monitoring, and reporting within a single platform.",
            "GPS based tracking provided accurate insight into guard locations, shift durations, and patrol coverage across sites.",
            "Centralized reporting simplified documentation and allowed the entire team to access real time information without switching between systems.",
            "The platform also improved client communication by enabling reports to be shared directly or accessed through the client portal, eliminating delays and strengthening transparency.",
        ],
        testimonal : {
            quote: Quote,
            info: "GuardsPro has given us accurate visibility into where guards are, how long they are on shift, and how patrols are being completed all in one system.",
            name: "Joel M.",
            subname: "Operation Manager, Midwest Protection",
            logo: SteadfastLogo,
        },
    },
    {
        id: "results",
        title: "The Results",
        paragraphs: [
            "With GuardsPro fully integrated, Steadfast Alliance achieved measurable improvements in operational efficiency and accountability.",
            "Accurate guard tracking reduced uncertainty around site coverage and shift compliance.",
            "Centralized time tracking and reporting significantly reduced administrative workload and improved consistency across operations.",
            "Clients gained faster access to reports and clearer visibility into on site activity, reducing follow ups and strengthening trust.",
            "Overall, the organization now operates with greater efficiency while maintaining higher standards of service quality and accountability.",
        ],
        testimonal : {
            quote: Quote,
            info: "Having reporting, time tracking, and client access in one platform has significantly improved how our team operates day to day.",
            name: "Joel M.",
            subname: "Operation Manager, Midwest Protection",
            logo: SteadfastLogo,
        },
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For Steadfast Alliance Inc, GuardsPro became a foundational operational system for visibility, efficiency, and control.",
            "By consolidating guard tracking, time management, reporting, and client communication into one platform, GuardsPro supports smoother daily operations and stronger collaboration across teams.",
            "The result is a streamlined security operation that delivers reliable service while reducing administrative complexity and improving client confidence.",
        ],
    },
];

export const assets = {
    quoteIcon,
};