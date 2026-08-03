import ArmourCasestudy from '@/assets/images/Case-Studies/Direct-Protective-Banner.avif'
import quoteIcon from "@/assets/images/Quote-02.svg";
import VirozLogo from '@/assets/images/Direct-Protective-Logo.svg'
import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'

import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"

export const hero = {

        badge: "Case Study of",
        company: {
            logo: VirozLogo,
        },
        title: "Direct Protective Services Optimizes Operations with GuardsPro",
        details: [
            {
                icon: ArmourBuilding,
                label: "Industry",
                Description: "Armored Transportation & Security",
            },
            {
                icon: ArmourLocation,
                label: "Location",
                Description: "Oklahoma, USA",
            },
            {
                icon: ArmourUsergroup,
                label: "Size",
                Description: "Multi-State Guard & Route Operations",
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
            "Direct Protective Services is an armored transportation and security company providing protective services across Oklahoma, Texas, Arkansas, Kansas, and Colorado. Their operations include armored cash logistics, ATM replenishment routes, and stationed security officers responsible for protecting client locations and assets.",
            "Because their work involves both mobile route officers and posted security personnel, accurate field documentation and clear communication between officers and the back office are critical to maintaining accountability and operational control.",
            "As the organization continued expanding its regional operations, Direct Protective Services sought a platform that could standardize reporting and provide a reliable system for tracking guard activities across multiple locations and routes.",
            "To support these needs, the company implemented GuardsPro to unify reporting, field documentation, and operational communication into a single digital system.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
            "Before adopting GuardsPro, Direct Protective Services lacked a standardized reporting structure for documenting daily activities and security incidents.",
            "Route officers responsible for ATM replenishments and perimeter patrols needed a more reliable method to record their work while in the field. Without a centralized platform, gathering detailed documentation required additional administrative effort and follow-ups.",
            "The company also required a structured system for roving guard check-ins and patrol verification. Ensuring that mobile officers completed their assigned checkpoints and documenting those activities consistently was difficult without digital tools designed for field operations.",
            "Additionally, the team needed faster communication between officers and the back office so that information from the field could be accessed quickly when needed.",
        ],
    },
    {
        id: "solution",
        title: "The Solution",
        paragraphs: [
            "Direct Protective Services adopted GuardsPro to centralize field reporting and streamline documentation for both route officers and stationed guards.",
            "Using the GuardsPro mobile app, officers document daily operations, ATM replenishment activities, and security incidents directly from the field. Photos and videos can be attached to reports, providing visual documentation that strengthens incident records and operational transparency.",
            "Customized reporting templates allow the company to capture detailed information specific to their operations, including ATM replenishment reports and post incident documentation.",
            "For roving operations, GuardsPro provides structured perimeter check-ins and patrol tracking, helping ensure that route officers complete required checkpoints and record their activities accurately.",
            "The platform also enables seamless communication between field officers and the back office. Information entered by officers becomes available to administrators in near real time through the GuardsPro web dashboard, allowing management to review field updates immediately.",
            "Both posted security officers and mobile route personnel rely on the platform daily to access information, submit reports, and document activities across multiple states.",
        ],
    },
    {
        id: "results",
        title: "The Results",
        paragraphs: [
            "With GuardsPro integrated into their operations, Direct Protective Services has significantly improved efficiency across both field and administrative workflows.",
            "Route officers and posted guards now document their work digitally, ensuring that daily activities, ATM service operations, and incidents are recorded consistently.",
            "Supervisors and back-office staff can quickly access field information through the GuardsPro platform, reducing delays and improving operational awareness.",
            "The ability to attach photos and videos to reports has strengthened documentation and improved the quality of incident reporting.",
            "Overall, the platform has streamlined communication between officers and administrators, enabling the team to access critical operational information throughout the day.",
        ],
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For Direct Protective Services, GuardsPro has become a valuable operational tool that supports both mobile and stationed security teams.",
            "By providing structured reporting, real-time communication, and centralized documentation, the platform has improved efficiency and simplified daily operations.",
            "With GuardsPro, Direct Protective Services can manage route officers, document critical security activities, and maintain clear visibility across their multi-state operations—ensuring reliable service and stronger operational control.",
        ],
    },
];

export const assets = {
    quoteIcon,
};