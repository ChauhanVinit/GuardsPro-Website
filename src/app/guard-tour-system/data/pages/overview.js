import actionableData from '@/assets/images/Actionable-Data.svg'
import realTimeInsights from '@/assets/images/Real-Time-Insights.svg'
import securityOperations from '@/assets/images/Security-Operations.svg'
import systemLog from '@/assets/images/System-Log-Audit.svg'
import roleManagement from '@/assets/images/Efficient-Role-Management.svg'
import ensuredCompliance from '@/assets/images/Ensured-Compliance.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-01.png'
import diverseFunctions from '@/assets/images/BOD/Overview/diverse-functions-update.avif'
import guardSchedules from '@/assets/images/BOD/Overview/guard-schedules-update.avif'
import securityTeam from '@/assets/images/BOD/Overview/security-team-update.avif'
import liveDatainsights from '@/assets/images/BOD/Overview/live-data-insights-update.avif'
import heroBanner from '@/assets/images/BOD/Overview/Overview-Banner-Image-update.avif'

import KpichartIcon from '@/assets/images/KPI-Chart.svg'
import Kpichart from '@/assets/images/Performance-KPIs.svg'
import SiteToursIcon from '@/assets/images/Site-Tours.svg'
import SiteTours from '@/assets/images/Verified-Site-Tours.svg'
import SiteChecklistsIcon from '@/assets/images/Site-Checklists.svg'
import AutomatedReportingIcon from '@/assets/images/Automated-Reporting.svg'
import GeoFencingIcon from '@/assets/images/Geo-Fencing.svg'

import SkillsetMatch from '@/assets/images/Skill-set-Matching.svg'
import DigitleVault from '@/assets/images/Digitle-licence-Vault.svg'
import AvailabilityCalender from '@/assets/images/Availability-Calender.svg'
import PerformanceBadging from '@/assets/images/Performance-Badging.svg'
import PayrollSync from '@/assets/images/Smart-Payroll-Sync.svg'
import IncidentPrediction from '@/assets/images/Incident-Prediction.svg'
import BadgingShield from '@/assets/images/Badging-Shield.svg'
import ClientTransperancy from '@/assets/images/Client-Transperancy.png'
import ClientControl from '@/assets/images/Client-Portal-Control.svg'
import AuditLogsIcon from '@/assets/images/Audit-Ready-Logs-Icon.svg'
import GranularIcon from '@/assets/images/Granular-Role-Icon.svg'
import GuardExcellence from '@/assets/images/Guard-Excellence.svg'
import InteractiveTour from '@/assets/images/Interactive-Product-Tour.png'
import RealtimeOperations from '@/assets/images/Real-time-Operations.svg'
import SeamlessIntegration from '@/assets/images/Seamless-Payroll-Integration.svg'
import AutomatedCompliance from '@/assets/images/Automated-Compliance.svg'

import SiteControl from '@/assets/images/BOD/Overview/Site-Control-image.avif'

const data = {
    metaTitle: "Operations Dashboard | Security Guard Management Platform | GuardsPro",
    metaDescription: "Monitor guards, operations, reports, and security activities in one powerful back-office dashboard designed for modern security companies.",
    keywords: [
        "Physical Security Operations",
        "Security Guard Management Software",
        "Security Management Platform",
        "Automated Client Reporting",
        "Live GPS Guard Tracking",
        "Mobile Reporting",
        "Guard Scheduling",
        "Security Workforce Management",
    ],
    abstract: "Centralized dashboard for managing security teams, operations, and performance.",

    hero: {
        title: 'Optimize Your Physical Security Operations With GuardsPro',
        imageSrc: heroBanner,
        highlightWord: 'GuardsPro',
        description: "Manage guards, clients, and post sites seamlessly from one powerful platform. GuardsPro’s all-in-one security guard management software enhances accountability, improves productivity, and delivers complete operational visibility.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/overview.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: realTimeInsights,
            title: 'Automate Site Security With Actionable Real-Time Insights'
        },
        {
            id: 2,
            icon: actionableData,
            title: `Simplify Decision Making By Accessing Actionable\n Data`
        },
        {
            id: 3,
            icon: securityOperations,
            title: 'Enhance Efficiency And Effectiveness Of Your Security Operations'
        },
        ],
    },

    granularPostSiteControl: {
        headingTag: "Field Intelligence",
        title: "Complete Control Over Every Post Site",
        cards: [
            {
                id: 1,
                icon: KpichartIcon,
                title: "Interactive Performance KPIs",
                description: "Real-time data streams visualize site efficiency, guard response times, and incident frequency in high-fidelity dashboards.",
                image: Kpichart,
                size: "large",
            },
            {
                id: 2,
                icon: SiteToursIcon,
                title: "Verified Site Tours",
                description: "Mandatory NFC/QR checkpoints with instant photo proof-of-presence and live GPS timestamps.",
                image: SiteTours,
                size: "large",
            },
            {
                id: 3,
                icon: SiteChecklistsIcon,
                title: "Custom Site Checklists",
                description: "Dynamic workflows tailored to each client's unique security standard operating procedures.",
            },
            {
                id: 4,
                icon: AutomatedReportingIcon,
                title: "Automated Reporting",
                description: "Instant white-labeled PDF reports delivered automatically to stakeholders upon tour completion.",
            },
            {
                id: 5,
                icon: GeoFencingIcon,
                title: "Geofencing",
                description: "Precision geofencing with instant alerts the moment a guard leaves their  assigned post site area.",
            },
        ],
    },

    humanCapital: {
        headingTag: "Human Capital",
        title: "Upholding Guard Excellence",
        cards: [
            {
                id: 1,
                icon: SkillsetMatch,
                title: "Skill Assignments",
                description: "Assign guards to posts based on certifications such as CPR, armed licensing, or executive protection training.",
                badges: ["Executive", "Certified", "Armed"],
                matchScore: "98%",
            },
            {
                id: 2,
                icon: DigitleVault,
                title: "Digital License Vault",
                description: "Centralized repository for BSIS, firearm permits, and CPR certs with automated 30-day expiration alerts.",
                complianceRate: 85,
                //matchScore: BadgingShield,
            },
            {
                id: 3,
                icon: AvailabilityCalender,
                title: "Availability Calendar",
                description: "Dynamic scheduling grid where guards update availability in real-time via the mobile portal.",
                showBottomBar: true,
            },
            {
                id: 4,
                icon: PerformanceBadging,
                title: "Performance Badging",
                description: "Gamified rewards for punctuality and report accuracy to drive high-performance cultures.",
                scoreDots: true
            },
            {
                id: 5,
                icon: PayrollSync,
                title: "Smart Payroll Sync",
                description: "Direct integration from GPS-verified clock-ins to major payroll providers like ADP and Workday.",
                status: "Active Integration",
            },
            {
                id: 6,
                icon: IncidentPrediction,
                title: "AI Incident Prediction",
                description: "Predictive analysis of historical data to suggest increased patrols during high-risk windows.",
                prediction: true,
            },
        ]
    },

    enterpriseHub: {
        headingTag: "Enterprise Hub",
        title: "Operational Control That \n Builds Client Trust",
        image: ClientTransperancy,
        cards: [
            {
                id: 1,
                icon: ClientControl,
                title: "Client Portal Control",
                description: "Give clients a clear view of their sites with live tracking and instant incident updates as they happen.",
            },
            {
                id: 2,
                icon: AuditLogsIcon,
                title: "Audit-Ready System Logs",
                description: "Maintain a clear record of all administrative activity with protected logs designed for audit and compliance needs.",
            },
            {
                id: 3,
                icon: GranularIcon,
                title: "Role-Based Access Control",
                description: "Assign role-based access for supervisors, managers, and back-office teams with clearly set permissions.",
            },
        ],
    },

    humanCapitalQuickCards: {
        headingTag: "Operation Hub",
        title: "Centralized Security Management",
        image: GuardExcellence,
        cards: [
            {
                id: 1,
                title: "Client & Post Site Management",
                description: "Centralize site instructions, geofences, and client contact hierarchies.",
            },
            {
                id: 2,
                title: "Security Team & Dispatch",
                description: "Manage guard profiles, certifications, and instant emergency operations.",
            },
            {
                id: 3,
                title: "Financial Suite",
                description: "Automate accurate billing based on verified GPS clock-ins and logs.",
            },
        ],
    },

    interactiveTour: {
        headingTag: "See GuardsPro In Action",
        title: "Interactive Product Tour",
        mainImage: InteractiveTour,
        checklist: [
            "Live GPS Guard Tracking",
            "Automated Post Site Orders",
            "Real-Time Incident Reporting",
            "Payroll & Invoicing Demo",
            "Guard Scheduling Overview",
            "Time & Attendance Tracking",
        ],
        cards: [
            {
                id: 1,
                icon: RealtimeOperations,
                title: "Real-Time Operations",
                description: "Stay updated on site activity and coordinate between field teams.",
                color: "#2563EB",
            },
            {
                id: 2,
                icon: AutomatedCompliance,
                title: "Automated Compliance",
                description: "Verify guard credentials and confirm patrol completion without manual follow-ups.",
                color: "#08A170", // green
            },
            {
                id: 3,
                icon: SeamlessIntegration,
                title: "Verified Attendance Records",
                description: "Ensure accurate shift data with validated check-ins and completed patrols.",
                color: "#9C28B1", // purple
            },
        ],
    },

    siteControl: {
    headingTag: "Operations Suite",
    title: "End-to-End Workforce and Site Control",
    features: [
            {
                title: "Client Management",
                description: "Centralize site instructions, geofences, and client contact hierarchies."
            },
            {
                title: "Post Site Management",
                description: "Organize site instructions, patrol zones, and key contacts in one view."
            },
            {
                title: "Security Team & Dispatch",
                description: "Manage guard profiles, certifications, and instant emergency operations."
            },
            {
                title: "Financial Suite",
                description: "Automate accurate billing based on verified GPS clock-ins and logs."
            }
        ],
        image: SiteControl
    },

    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: "Strengthen Security Team Coordination With Secure Communication Tools",
            description: "Keep all security teams connected through real-time communication. GuardsPro Messenger enables guards, supervisors, and dispatchers to share instructions, updates, and alerts instantly for smoother coordination and faster response across all site operations.",
            bulletPoints: [
                'Improve team coordination with instant, role-based communication',
                'Deliver critical updates and instructions without delays or confusion',
                'Enhance on-ground awareness for quicker response actions',
            ],
            image: liveDatainsights,
            alt: 'Live Data Insights',
        },
        {
            id: 2,
            title: 'Automate Site Security Operations With Real-Time Actionable Insights',
            description: 'Gain control over your security operations with clear, real-time data that supports faster and more informed action. From live GPS tracking to automated reporting and activity updates, GuardsPro helps security teams shift from reactive responses to proactive decision-making.',
            bulletPoints: [
                'Strengthen accountability across the entire security workforce',
                'Support faster, well-informed decisions using real-time insights',
                'Improve resource planning overall efficiency across sites',
            ],
            image: securityTeam,
            alt: 'Team Communication',
        },
        {
            id: 3,
            title: 'Simplify and Automate Guard Scheduling for Smarter Shift Management',
            description: "Eliminate manual scheduling challenges with GuardsPro’s smart scheduling system. Assign shifts by experience, manage time-off efficiently, and ensure uninterrupted coverage. Keep schedules updated in real time to quickly adapt and maintain smooth security operations.",
            bulletPoints: [
                'Maintain consistent organization across all post sites',
                'Ensure flexible and reliable shift planning for guards',
                'Reduce scheduling errors and improve overall efficiency',
            ],
            image: guardSchedules,
            alt: 'Guard Scheduling',
        },
        {
            id: 4,
            title: 'Manage All Security Operations Seamlessly in One Centralized Platform',
            description: "GuardsPro brings all key security functions into one unified system, including billing, visitor management, patrol tracking, reporting, and site analytics. It helps streamline day-to-day operations while giving you clear visibility and control across all active locations.",
            bulletPoints: [
                'Create accurate invoices and estimates quickly with built-in tools',
                'Maintain digital visitor logs for secure entry management',
                'Monitor vehicle patrol routes for continuous site coverage',
            ],
            image: diverseFunctions,
            alt: 'Guard Scheduling',
        },
        ],
    },
    actionableIntelligence: {
        heading: 'Unlock Even More Benefits With GuardsPro’s Advanced Features',
        benefitsData: [{
            id: 1,
            icon: ensuredCompliance,
            title: 'Ensured Compliance',
            description: 'Share policies, post orders, and essential documents digitally. Require guard acknowledgment before starting a shift to maintain compliance and awareness.'
        },
        {
            id: 2,
            icon: roleManagement,
            title: 'Efficient Role Management',
            description: 'Assign custom user roles and access levels directly through the GuardsPro Back-Office Dashboard. Organize your workforce effectively and maintain clear system control as your company grows.'
        },
        {
            id: 3,
            icon: systemLog,
            title: 'System Log Audit',
            description: 'Track login activity for all back-office users. Review timestamps and event logs to maintain transparency and strengthen administrative oversight.'
        },],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: "GuardsPro has become an indispensable asset for our business’s security. Its intuitive platform not only saves us considerable amount of time and hassle and provides real-time insights into on-site activities and incidents which brings effectiveness into security operations.",
        name: 'Jamal A.',
        org: 'Defender Security Services',
    },
}

export default data