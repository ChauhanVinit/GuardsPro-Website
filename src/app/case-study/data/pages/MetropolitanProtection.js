import ArmourCasestudy from '@/assets/images/Case-Studies/Metropolitan-Banner.avif'
import quoteIcon from "@/assets/images/Quote-02.svg";
import Metropolitian from '@/assets/images/Metropolitan-Police-Protection-Logo.svg'
import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'
import Quote from '@/assets/images/Quote-New-Icon.svg'
import Guardexlogo from "@/assets/images/Guard-ex-logo.svg"
import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"
import MetropolitanLogo from "@/assets/images/Metropolitan-CaseStudy-Logo.svg"

export const hero = {
        badge: "Case Study of",
        company: {
            logo: Metropolitian,
        },
        title: "How GuardsPro Transformed Metropolitan Police Protection",
        details: [
            {
                icon: ArmourBuilding,
                label: "Industry",
                Description: "Private Security Services",
            },
            {
                icon: ArmourLocation,
                label: "Location",
                Description: "United States",
            },
            {
                icon: ArmourUsergroup,
                label: "Size",
                Description: "Multi Site Security Operations",
            },
            {
                icon: ArmourAgreement,
                label: "GuardsPro",
                Description: "Users since 2023",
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
            "Metropolitan Police Protection and Security Services delivers comprehensive security solutions across commercial properties, residential communities, construction sites, special events, and private client environments.",
            "Their services include static guarding, mobile patrols, access control, and incident response across multiple locations, each with unique operational requirements.",
            "As the organization expanded, leadership recognized the need for a centralized platform to standardize workflows, improve real time oversight, and support scalable growth.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
            "Before implementing GuardsPro, daily operations relied heavily on manual coordination and disconnected systems. Scheduling guards, tracking site activity, and compiling reports required significant administrative effort.",
            "Limited real time visibility made it difficult to ensure consistent performance, compliance, and accountability across locations. As the company grew, maintaining service standards and timely client communication became increasingly complex without a unified operational system.",
        ],
    },
    {
        id: "solution",
        title: "The Solution",
        paragraphs: [
            "Metropolitan Police Protection and Security Services implemented GuardsPro to centralize scheduling, reporting, GPS tracking, site tours, and KPI monitoring into one integrated platform.",
            "Supervisors gained real time visibility into guard activity, enabling faster responses and stronger patrol compliance across sites.",
            "Custom site tours and standardized reporting ensured guards consistently followed location specific protocols, while KPI tracking provided leadership with measurable performance insights.",
            "The onboarding process was seamless, allowing teams to transition smoothly without disrupting ongoing operations.",
        ],
        testimonal : {
            quote: Quote,
            info: "GuardsPro has brought structure, visibility, and accountability to our operations. It has transformed how we manage sites, guards, and client communication.",
            name: "Kevin W.",
            subname: "Operations Management",
            logo: MetropolitanLogo,
        },
    },
    {
        id: "results",
        title: "The Results",
        paragraphs: [
            "With GuardsPro fully integrated, the organization achieved measurable improvements in productivity, accountability, and communication.",
            "Administrative workload decreased through automated reporting and centralized data access.",
            "Improved field visibility enabled faster incident response and more proactive supervision, while standardized workflows ensured consistent service delivery across all sites.",
            "Clients benefited from real time access to reports and activity logs, reducing follow ups and strengthening trust. Overall operational efficiency improved alongside higher client satisfaction.",
        ],
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For Metropolitan Police Protection and Security Services, GuardsPro became a central driver of transparency, compliance, and performance management.",
            "By connecting field activity with centralized oversight and clear documentation, the platform strengthened accountability while supporting long term operational growth.",
        ],

        testimonal : {
            quote: Quote,
            info: "Having all operational data including activity reports and performance metrics in one place has significantly improved coordination and decision making.",
            name: "Kevin W.",
            subname: "Security Operations Team",
            logo: MetropolitanLogo,
        }
    },
];

export const assets = {
    quoteIcon,
};