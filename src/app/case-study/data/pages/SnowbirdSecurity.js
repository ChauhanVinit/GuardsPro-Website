import ArmourCasestudy from '@/assets/images/Case-Studies/Snowbird-Security-Banner.avif'
import quoteIcon from "@/assets/images/Quote-02.svg";
import ArmourLogo from '@/assets/images/Snowbird-Security-Logo.svg'
import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'
import Quote from '@/assets/images/Quote-New-Icon.svg'
import Guardexlogo from "@/assets/images/Guard-ex-logo.svg"
import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"

import SnowbirdLogo from '@/assets/images/SnowBirdLogo.svg'

export const hero = {

        badge: "Case Study of",
        company: {
            logo: ArmourLogo,
        },
        title: "Snowbird Security Improves Campus Ops with GuardsPro",
        details: [
            {
                icon: ArmourBuilding,
                label: "Industry",
                Description: "Private Security Services",
            },
            {
                icon: ArmourLocation,
                label: "Location",
                Description: "Maine, USA",
            },
            {
                icon: ArmourUsergroup,
                label: "Size",
                Description: "On-site Guard Operations",
            },
            {
                icon: ArmourAgreement,
                label: "GuardsPro",
                Description: "Users since 2020",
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
            "Snowbird Security, LLC is a Maine-based security company providing professional guard services for educational institutions and local organizations. One of their key clients is a community college campus that requires consistent patrol coverage, detailed reporting, and reliable oversight of on-site security personnel.",
            "Campus environments require security teams to manage large areas, multiple buildings, and frequent patrol routines while maintaining accurate records of daily activity.",
            "As Snowbird Security expanded its responsibilities on campus, the company recognized the need for a centralized platform that could provide better visibility into guard movements, simplify scheduling, and document patrol activity in real time.",
            "To support their growing operational demands, Snowbird Security implemented GuardsPro to streamline campus security management and strengthen accountability across their guard teams.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
            "Managing security operations across a college campus presented several logistical challenges for Snowbird Security.",
            "Supervisors needed a reliable way to confirm that guards were completing patrols across multiple buildings and checkpoints. Without a structured system, verifying patrol routes and documenting site activity required frequent manual follow-ups.",
            "Tracking guard work hours and scheduling shifts also required additional administrative effort. As the number of patrols and assigned duties increased, maintaining accurate time records and ensuring consistent coverage became more complex.",
            "In addition, the team needed a better way to generate detailed reports for the college administration, providing clear documentation of patrol completion, incidents, and daily activity.",
            "Snowbird Security required a system that could bring scheduling, patrol tracking, reporting, and payroll processes into a single, organized workflow.",
        ],
    },
    {
        id: "solution",
        title: "The Solution",
        paragraphs: [
            "Snowbird Security adopted GuardsPro to digitize and streamline their campus security operations.",
            "Using GPS guard tracking and geofencing, supervisors can now monitor guard presence and confirm that personnel are on-site and following assigned patrol areas.",
            "QR code and virtual tag site tours were implemented across the campus to structure patrol routes. Guards scan checkpoints during patrols, creating a time-stamped digital record of completed tours.",
            "The task management system allows supervisors to assign specific duties and instructions to guards during their shifts, ensuring that important responsibilities are clearly communicated and documented.",
            "To manage staffing more efficiently, Snowbird Security utilizes the GuardsPro Scheduler with shift templates, allowing administrators to quickly assign shifts while maintaining consistent coverage across the campus.",
            "Guards clock in and out using the time clock feature, automatically recording work hours. These time records flow directly into GuardsPro’s payroll system, simplifying payroll generation and reducing administrative workload.",
            "For patrol operations, vehicle patrol tracking enables supervisors to monitor mobile patrols across the campus perimeter and parking areas.",
            "Custom reports and automated activity reports provide Snowbird Security and the college administration with accurate, real-time documentation of security activity.",
        ],
        testimonal : {
            quote: Quote,
            info: "GuardsPro gives us complete visibility into our campus patrol operations. We can verify patrols, track guard activity, and manage scheduling all from one system.",
            name: "Management Team",
            subname: "Snowbird Security, LLC",
            logo: SnowbirdLogo,
        },
    },
    {
        id: "results",
        title: "The Results",
        paragraphs: [
            "After implementing GuardsPro, Snowbird Security significantly improved operational oversight and documentation across their campus security operations.",
            "Supervisors now have real-time visibility into guard locations and patrol completion, reducing the need for manual check-ins and follow-up calls.",
            "Structured site tours and digital checkpoints ensure that patrols are completed consistently and recorded automatically.",
            "Scheduling and payroll processes are now more streamlined, with shift templates and automated time tracking reducing administrative tasks for the management team.",
            "Detailed reporting also provides the community college client with clear proof of performance, increasing transparency and confidence in Snowbird Security’s services.",
        ],
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For Snowbird Security, GuardsPro has become an essential platform for managing campus security operations efficiently.",
            "By combining patrol tracking, scheduling, time management, and reporting into a single system, the company has strengthened accountability and simplified daily operations.",
            "With improved visibility, structured patrol processes, and automated documentation, Snowbird Security is better equipped to maintain a safe and well-monitored campus environment while continuing to scale their services effectively.",
        ],
    },
];

export const assets = {
    quoteIcon,
};