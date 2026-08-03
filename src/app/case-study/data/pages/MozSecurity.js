import ArmourCasestudy from '@/assets/images/Case-Studies/MozSecurity-Banner.avif'
import quoteIcon from "@/assets/images/Quote-02.svg";
import ProtectiveLogo from '@/assets/images/MozSecurity-New-Logo.svg'
import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'
import Quote from '@/assets/images/Quote-New-Icon.svg'
import Guardexlogo from "@/assets/images/Guard-ex-logo.svg"
import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"
import MozSecurityLogo from "@/assets/images/MozSecurity-Logo.svg"

export const hero = {
    
        badge: "Case Study of",
        company: {
            logo: ProtectiveLogo,
        },
        title: "MozSecurity Scales Nationwide Security Operations with GuardsPro",
        details: [
            {
                icon: ArmourBuilding,
                label: "Industry",
                Description: "Private Security Services",
            },
            {
                icon: ArmourLocation,
                label: "Location",
                Description: "Mozambique",
            },
            {
                icon: ArmourUsergroup,
                label: "Size",
                Description: "Nationwide Security Operations",
            },
            {
                icon: ArmourAgreement,
                label: "GuardsPro",
                Description: "Users since 2022",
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
            "MozSecurity is a private security company with more than 15 years of experience operating across all provinces of Mozambique.",
            "The company provides guarding, supervision, and operational response services for private businesses, international organizations, and NGOs.",
            "Managing security operations at a national scale requires strong coordination, structured supervision, and efficient communication between field teams and the control room.",
            "As MozSecurity’s operational footprint expanded, the organization began searching for a technology platform capable of supporting complex, distributed operations while improving visibility across teams.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
            "Before implementing GuardsPro, supervision relied heavily on traditional patrol sticks and manual oversight methods.",
            "While functional, these tools limited real time visibility into patrol activity and made it difficult to trace operational events across sites.",
            "Without centralized live data, coordinating field teams and responding quickly to incidents became more challenging.",
            "Leadership recognized the need for a modern platform that could replace manual processes and provide actionable operational insight.",
        ],
        testimonal : {
            quote: Quote,
            info: "Our operations span multiple regions, and relying on traditional supervision methods made it harder to maintain real time visibility and coordination.",
            name: "Mauritio A.",
            subname: "Security Operations Team",
            logo: MozSecurityLogo,
        },
    },
    {
        id: "solution",
        title: "The Solution",
        paragraphs: [
            "MozSecurity implemented GuardsPro to modernize field supervision and strengthen operational coordination between teams in the field and the control room.",
            "Patrol routes, checkpoints, and tasks were structured through the mobile app, allowing guards and supervisors to execute duties in a consistent and trackable way.",
            "Dispatch and reporting tools enabled the control room to monitor activity in real time, coordinate responses, and maintain centralized operational records.",
            "This shift brought near real time communication between field teams and command staff, significantly improving operational awareness.",
        ],
        testimonal : {
            quote: Quote,
            info: "GuardsPro gives us real time operational visibility and strong communication between the field and control room, which is essential for managing complex security operations.",
            name: "Mauritio A.",
            subname: "Executive Leadership",
            logo: MozSecurityLogo,
        },
    },
    {
        id: "results",
        title: "The Results",
        paragraphs: [
            "With GuardsPro fully integrated, MozSecurity achieved measurable improvements in visibility, efficiency, and operational coordination.",
            "Enhanced real time oversight helped reduce incidents and operational disruptions across sites.",
            "Improved supervision planning also reduced unnecessary vehicle movement, lowering fuel consumption and minimizing wear on patrol vehicles.",
            "Operational workflows became more structured and consistent, allowing MozSecurity to manage large scale deployments across the country more effectively.",
        ],
        testimonal : {
            quote: Quote,
            info: "The improvement in communication and supervision has had a direct impact on operational efficiency and service quality.",
            name: "Mauritio A.",
            subname: "Security Operations Team",
            logo: MozSecurityLogo,
        },
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For MozSecurity, GuardsPro became a critical platform for managing complex nationwide security operations.",
            "By combining real time visibility with stronger communication between field teams and the control room, the platform strengthened operational control and improved service delivery.",
            "Today, GuardsPro continues to support MozSecurity’s ability to manage distributed teams efficiently while maintaining high operational standards across diverse environments.",
        ],
    },
];

export const assets = {
    quoteIcon,
};