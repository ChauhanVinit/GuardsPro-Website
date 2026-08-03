// Images
import quoteIcon from "@/assets/images/Quote-02.svg";
import personA from "@/assets/images/person-02.svg";
import FindOutHow from "@/assets/images/Find-Out-How.svg";
import FindInteractiveDemo from "@/assets/images/Find-Interactive-Demo.svg";
import CasestudiesUserBanner from "@/assets/images/Case-Studies/GuadEx-Banner.avif"
import GuardEXLogo from "@/assets/images/GuardEX-Logo.svg"
import SidebarBottom from "@/assets/images/Sidebar-Bottom.svg"

//The Challange
import FragmentCommunication from "@/assets/images/Fragment-Communication-Update.png"
import Timeline from "@/assets/images/Follow-UP-Timeline.svg"
import HandwrittenLogs from "@/assets/images/Handwritten-logs-Icon.svg"
import ClientReporting from "@/assets/images/Client-Reporting-Icon.svg"
import Avatar1 from '@/assets/images/Avatar-Icon1.svg'
import Avatar2 from "@/assets/images/Avatar-Icon2.svg"

//The Solution
import LiveMap from "@/assets/images/Live-Operations-Map.svg"
import OperationMapBanner from "@/assets/images/Operation-Map.svg"
import CentralizedOperations from "@/assets/images/Centralized-Operations-Icon.svg"
import LiveOversight from "@/assets/images/Live-Oversight-Icon.svg"
import StructuredWorkflows from "@/assets/images/Structured-Workflows-Icon.svg"
import RealtimeReporting from "@/assets/images/Real-time-Reporting.svg"
import CentralizedScheduling from "@/assets/images/Centralized-Scheduling.svg"
import RealtimeReportingIcon from "@/assets/images/Real-time-Reporting-Icon.svg"
import Quote from "@/assets/images/Quote-New-Icon.svg"
import Guardexlogo from "@/assets/images/Guard-ex-logo.svg"

//The Result
import ImprovedAccountability from "@/assets/images/Improved-Accountability.svg"
import ClientTransparency from "@/assets/images/Client-Transparency.svg"
import OperationalConsistency from "@/assets/images/Operational-Consistency.svg"
import InternalConfidence from "@/assets/images/Internal-Confidence.svg"
import PerformanceMetrics from "@/assets/images/Performance-Metrics.svg"

import ArmourBuilding from '@/assets/images/Armour-Building.svg'
import ArmourLocation from '@/assets/images/Armour-Location.svg'
import ArmourUsergroup from '@/assets/images/Armour-Usergroup.svg'
import ArmourAgreement from '@/assets/images/Armour-Agreement.svg'

export const hero = {
    
        badge: "Case Study of",
        company: {
            logo: GuardEXLogo,
        },
        title: "GuardEX Security Transforms Security Operations with GuardsPro",
        details: [
            {
                icon: ArmourBuilding,
                label: "Industry",
                value: "Private Security Services",
            },
            {
                icon: ArmourLocation,
                label: "Location",
                value: " New Jersey, USA",
            },
            {
                icon: ArmourUsergroup,
                label: "Size",
                value: "On-site Guard Operations",
            },
            {
                icon: ArmourAgreement,
                label: "GuardsPro",
                value: "Users since 2017",
            },
        ],
        bannerImage: CasestudiesUserBanner,
    

    sidebarCard: {
        image: SidebarBottom,
        buttons: [
            {
                label: "Sign Up For Free",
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

    sidebarAssets: {
        findOutHow: FindOutHow,
        findInteractiveDemo: FindInteractiveDemo,
    },
};

export const highlightQuote = {
    quote: "The evolution of GuardsPro’s product is really impressive. We have been using it for a long time now and continue to reap the many benefits it offers.",
    person: {
        name: "Kevin W.",
        role: "Product Manager, Armor Protection Group",
        avatar: personA,
    },
    quoteIcon,
};

export const sections = [
    {
        id: "background",
        title: "Background",
        paragraphs: [
            "GuardEX Security is a New Jersey–based security company providing on-site guard services for commercial properties and businesses. Their operations are built around dependable coverage, clearly defined procedures, and detailed documentation that keeps internal teams and clients informed.",
            "As client expectations increased, GuardEX recognized the need for stronger operational visibility and more consistent reporting across sites.",
            "To better support their field teams and maintain transparency, they sought a modern guard management platform that could unify daily operations and provide reliable, real-time insight.",
        ],
    },
    {
        id: "challenge",
        title: "The challenge",
        subtitle: "The Challenges of Traditional Security Operations",
        badge: "Traditional Method",
        paragraphs: [
            "Before adopting GuardsPro, GuardEX faced ongoing challenges with time clock management and limited real-time awareness of on-site activity.",
            "Verifying guard presence, tracking shift changes, and maintaining consistent documentation required manual follow-ups and fragmented communication.",
            "Client reporting also lacked standardization. Proof-of-performance relied heavily on phone calls, messages, and handwritten logs.",
            "As operations expanded, these gaps became increasingly difficult to manage efficiently.",
        ],

        visuals: {
            mainGraphic: {
                title: "Fragmented Communication",
                image: FragmentCommunication,
            },
            timeline: {
                title: "Manual Follow-ups Timeline",
                image: Timeline,
            },
            challange: {
                title: [
                    "The Challenges of",
                    "Traditional Security Operations"
                ],
                description: "Verifying guard presence, tracking shift changes, and maintaining consistent documentation required manual follow-ups and fragmented communication.",
            },
            painPoints: [
                {
                    icon: HandwrittenLogs,
                    description: "Proof-of-performance relied heavily on phone calls, messages, and handwritten logs.",
                },
                {
                    icon: ClientReporting,
                    description: "Client reporting also lacked standardization across different sites.",
                },
            ],
            avatars: [
                {
                    image: Avatar1,
                },
                {
                    image: Avatar2,
                },
            ],
        },
    },
    {
        id: "solution",
        title: "The solution",
        paragraphs: [
            "GuardEX implemented GuardsPro to centralize scheduling, time tracking, and on-site activity monitoring into a single platform.",
            "GPS-based tracking and live guard visibility immediately improved operational oversight. Geofencing provided clear confirmation of arrivals, departures, and site compliance.",
            "Custom post orders, site-specific tours, and checkpoints allowed GuardEX to convert client requirements into structured, trackable workflows",
            "GuardsPro also streamlined reporting. Activity and incident reports were captured in real time and automatically delivered to clients, ensuring accuracy, consistency, and transparency without added administrative workload.",
        ],
        visuals: {
            mainGraphic: {
                image: LiveMap,
                title: "Live Operations Map",
                subtitle: "Live Tracking Active",
            },
            operationMapBanner: {
                image: OperationMapBanner,
            },
            featureCards: [
                {
                    icon: CentralizedOperations,
                    title: "Centralized Operations",
                },
                {
                    icon: LiveOversight,
                    title: "Live Oversight",
                },
                {
                    icon: StructuredWorkflows,
                    title: "Structured Workflows",
                },
                {
                    icon: RealtimeReporting,
                    title: "Real-Time Reporting",
                },
            ],
            dashboardCards: [
                {
                    type: "schedule",
                    icon: CentralizedScheduling,
                    title: "Centralized Scheduling",
                    slots: [
                    { time: "8h" },
                    { time: "12h", active: true },
                    { time: "6h" },
                    { time: "8h" },
                    { time: "10h" },
                    ],
                },
                {
                    type: "report",
                    icon: RealtimeReportingIcon,
                    title: "Real-Time Reporting",
                    description:
                    '"Visual confirmation of delivery vehicle entering via Gate B without prior log. Investigating..."',
                    subtext: "gate_photo_3.jpg",
                    id: "4920",
                },
            ],
            testimonal: {
                quote: Quote,
                info: "Instead of chasing updates or logs, everything we need is already documented and accessible. That changes how efficiently we operate.",
                name: "Operations Team",
                subname: "GuardEX Security",
                logo: Guardexlogo,
            }
        },
    },
    {
        id: "results",
        title: "The results",
        paragraphs: [
            "With GuardsPro fully integrated into daily operations, GuardEX significantly improved accountability, response time, and operational control.",
            "Real-time visibility reduced manual follow-ups and eliminated many timecard disputes by clearly documenting clock-ins, clock-outs, and on-site presence.",
            "Standardized tours, post orders, and reporting ensured consistent execution across sites, even as staffing changed.",
            "For clients, automated daily activity reports delivered directly to their inbox increased transparency and reduced follow-up communication.",
            "Internally, the platform created a reliable system of checks and balances, allowing teams to respond faster and operate with greater confidence.",
        ],

        visuals: {
            resultHighlights: [
                {
                    icon: ImprovedAccountability,
                    title: "Improved Accountability",
                    description: "Real-time visibility reduced manual follow-ups and eliminated timecard disputes by documenting presence.",
                },
                {
                    icon: ClientTransparency,
                    title: "Client Transparency",
                    description: "Automated daily activity reports increased transparency and reduced follow-up communication.",
                },
                {
                    icon: OperationalConsistency,
                    title: "Operational Consistency",
                    description: "Standardized tours and reporting ensured consistent execution across all sites.",
                },
                {
                    icon: InternalConfidence,
                    title: "Internal Confidence",
                    description: "A reliable system of checks and balances allowed teams to respond faster and operate with greater confidence.",
                },
            ],

            performanceMetrics: {
                image: PerformanceMetrics,
                title: "Performance Metrics",
                stats: [
                    {
                        label: "Response Time",
                        value: "-40%",
                        subtext: "Efficiency gain",
                    },
                    {
                        label: "Reporting Accuracy",
                        value: "99.9%",
                        subtext: "+15% increase",
                    },
                    {
                        label: "Client Satisfaction",
                        value: "+25%",
                        subtext: "Post-integration",
                    },
                    {
                        label: "Operational Growth",
                        title: "Success Rate Trends",
                        descreption: "Continuous growth trajectory over the last 12 months following the GuardEX digital transformation.",
                        value: "+32%",
                        subtext: "Annualized",
                    },
                ],
            },
        },
    },
    {
        id: "conclusion",
        title: "Conclusion",
        paragraphs: [
            "For GuardEX Security, GuardsPro became a critical operational backbone — bringing visibility, structure, and documented proof into every aspect of their guard services.",
            "By connecting client expectations with real-world execution and automatic documentation, GuardsPro enabled GuardEX to scale efficiently without sacrificing quality.",
            "The result is stronger accountability, increased client trust, and a streamlined workflow that supports long-term growth in a demanding security environment.",
        ],

        testimonal : {
            quote: Quote,
            info: "GuardsPro gave us complete visibility across our sites. We can verify attendance, monitor activity, and deliver professional reports to clients without adding extra administrative work. It’s become an essential part of how we run our operations.",
            name: "Operations Management",
            subname: "GuardEX Security",
            logo: Guardexlogo,
        }
    },
];

export const assets = {
    quoteIcon,
};