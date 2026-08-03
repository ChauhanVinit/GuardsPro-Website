import ArmourCasestudy from '@/assets/images/Case-Studies/Rocky-Mountain-Security-Banner.avif'
import quoteIcon from "@/assets/images/Quote-02.svg";
import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'
import Quote from '@/assets/images/Quote-New-Icon.svg'
import BufordLogo from "@/assets/images/RockyMountain-Security-Logo.svg"

import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"
import RockymountenLogo from "@/assets/images/RockyMounten-Logo.svg"


export const hero = {
    badge: "Case Study of",
    company: {
        logo: BufordLogo,
    },
    title: "Rocky Mountain Security Service Elevates Patrol Oversight with GuardsPro",
    details: [
        {
            icon: ArmourBuilding,
            label: "Industry",
            value: "Private and Armed Security Services",
        },
        {
            icon: ArmourLocation,
            label: "Location",
            value: "United States",
        },
        {
            icon: ArmourUsergroup,
            label: "Size",
            value: "Patrol and Guard Operations",
        },
        {
            icon: ArmourAgreement,
            label: "GuardsPro",
            value: "Users since 2017",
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
            "Rocky Mountain Security Service is an armed private security patrol and guard services organization responsible for protecting client property, employees, and assets.",
            "Its officers enforce site policies while maintaining a safe, professional, and courteous presence across client locations.",
            "Because clients depend on consistent patrol execution and accurate documentation, operational integrity and accountability are central to the company’s mission.",
            "As field operations expanded, leadership sought a practical, field friendly platform that could strengthen oversight without adding operational complexity.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
            "Before implementing GuardsPro, verifying patrol compliance and reporting accuracy was a growing concern.",
            "Confirming that officers were completing inspections at the right locations and times required manual checks and follow ups.",
            "Without reliable automated tracking, ensuring honesty and consistency across patrol routes became increasingly difficult.",
            "As client expectations increased, maintaining accountability while preserving efficiency became critical.",
        ],
        testimonal : {
            quote: Quote,
            info: "Before GuardsPro, confirming patrol completion and inspection times required extra verification. We needed stronger proof built directly into the process.",
            name: "Johnson L.",
            subname: "Operations Leadership",
            logo: RockymountenLogo,
        },
    },
    {
        id: "solution",
        title: "The Solution",
        paragraphs: [
            "Rocky Mountain Security Service adopted GuardsPro to introduce structure and automated oversight into daily patrol operations.",
            "GPS tracking and geofencing enabled supervisors to confirm inspections within designated areas and at precise times.",
            "Officers began documenting patrol activity with detailed reports and photo attachments, providing clear visual verification for every inspection.",
            "Post orders were centralized within the system, ensuring officers had immediate access to clear site instructions.",
            "Scheduling tools further streamlined shift planning and reduced manual coordination.",
        ],
        testimonal : {
            quote: Quote,
            info: "The ability to verify patrols, inspection times, and attach photos to reports has made a noticeable difference for both management and clients.",
            name: "Johnson L.",
            subname: "Security Operations Team",
            logo: RockymountenLogo,
        },
    },
    {
        id: "results",
        title: "The Results",
        paragraphs: [
            "With GuardsPro fully integrated, Rocky Mountain Security Service significantly strengthened accountability and patrol integrity.",
            "GPS verification reduced falsified patrols and time discrepancies by introducing automated, location based confirmation.",
            "Photo supported reports increased transparency and credibility, giving clients greater confidence in the services delivered.",
            "Internally, supervisors spent less time verifying reports and more time focusing on proactive management and service improvement.",
            "Clients responded positively to the added transparency, particularly the inclusion of photo documentation and precise inspection details.",
        ],
        testimonal : {
            quote: Quote,
            info: "GuardsPro helps keep our officers accountable and honest. That accountability directly translates into better service and greater trust from our clients.",
            name: "Joel M.",
            subname: "Operations Leadership",
            logo: RockymountenLogo,
        },
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For Rocky Mountain Security Service, GuardsPro became a foundational system for reinforcing honesty, accountability, and operational control.",
            "By combining accurate patrol tracking, structured reporting, centralized post orders, and streamlined scheduling, the platform strengthened oversight while remaining simple for officers to use in the field.",
            "GuardsPro continues to support the company’s commitment to delivering dependable, high integrity security services that clients can confidently trust.",
        ],
    },
];

export const assets = {
    quoteIcon,
};