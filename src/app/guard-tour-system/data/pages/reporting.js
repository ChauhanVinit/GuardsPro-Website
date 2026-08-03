import activitiesIncidents from '@/assets/images/BOD/Reports/activities-Incidents-update.avif'
import OverviewB from '@/assets/images/BOD/Reports/Overview-02-update.avif'
import OverviewC from '@/assets/images/BOD/Reports/Overview-03-update.avif'
import actionableData from '@/assets/images/Reporting-Featers-Icon-2.svg'
import realTimeInsights from '@/assets/images/Reporting-Featers-Icon-1.svg'
import securityOperations from '@/assets/images/Security-Operations.svg'
import LiveData from '@/assets/images/Live-Data.svg'
import ReportCreation from '@/assets/images/Report-Creation.svg'
import TailoredReports from '@/assets/images/Tailored-Reports.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-02.png'
import heroImage from '@/assets/images/BOD/Reports/reportingHeroImage-update.avif'

const data = {
    metaTitle: "Real-Time Guard Reporting | Security Guard Management Platform | GuardsPro",
    metaDescription: "Generate real-time security reports, incident logs, and operational insights to improve guard performance and accountability.",
    keywords: [
        "Custom Reporting",
        "Security Reporting Software",
        "Incident Management",
        "Incident Reporting, GuardsPro",
    ],
    abstract: "Automated reporting system for security operations and guard activities.",
    
    hero: {
        title: 'GuardsPro’s Custom Reporting That Drives Better Security Decisions',
        imageSrc: heroImage,
        highlightWord: 'GuardsPro',
        description: "Track, document, and analyze every on-site activity with GuardsPro’s reporting software. From daily logs to critical incidents, gain real-time insights that improve accountability, response time, and site performance.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/GP+Reporting+Video.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: realTimeInsights,
            title: 'Bring clear transparency into all site activities and incident reporting'
        },
        {
            id: 2,
            icon: actionableData,
            title: 'Enable faster, more structured resolution of on-site security incidents'
        },
        {
            id: 3,
            icon: securityOperations,
            title: 'Create 25+ customizable reports tailored to operational needs'
        },
        ],
    },
    optimizeGuardManagement: {
        
        mediaContentData: [{
            id: 1,
            title: "Gain Comprehensive Reporting Insight Across All Post Site Activities",
            description: 
            [
                "Get a real-time overview of operations across all post sites. GuardsPro enables seamless tracking of check-ins, incidents, site tours, vehicle patrols, and geofence activity—so nothing is missed. Access reports quickly and keep your team focused on what matters most.",
            ],
            bulletPoints: ['Export reports instantly with multimedia attachments', 'Identify expired licenses at a glance with status indicators', 'Monitor reports and incidents through built-in stats dashboards'],
            image: activitiesIncidents,
            alt: 'Standardized Data'
        },
        {
            id: 2,
            title: 'Streamline Incident Reporting for Faster, More Coordinated On-Site Response',
            description: [
                "Capture and share detailed incident reports instantly with photos, videos, and precise location data for faster, more accurate response actions. Real-time updates, flagging, and watch features keep your team aligned and ready to act on emerging potential threats.",
            ],
            bulletPoints: ['Follow a structured approach to incident resolution', 'Capture incidents instantly to identify recurring risks', 'Strengthen preventive measures with actionable insights'],
            image: OverviewB,
            alt: 'Real-Time'
        },
        {
            id: 3,
            title: 'Create Unlimited Custom Reports To Address Your Operational Needs',
            description: 'Create, save, and assign fully customizable report templates for guards and post sites. Meet client-specific requirements with configurable fields, mandatory attachments, automated reminders, and smart tagging for easy organization and retrieval.',
            bulletPoints: ['Gain timely insights into site activity', 'Capture relevant data with customizable fields', 'Enable faster decisions with standardized reporting formats'],
            image: OverviewC,
            alt: 'Custom Reports'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Empower Your Team With Actionable Security Intelligence",
        description: "Turn daily reports into strategic insights. GuardsPro reporting software brings you standardized, GPS-tagged, multimedia-enabled reports for comprehensive documentation and accurate benchmarking.",
        benefitsData: [{
            id: 1,
            icon: TailoredReports,
            title: 'Standardized And Tailored Reports',
            description: 'Ensure consistency across all report types — from incident logs to site tours — with options to attach photos, GPS locations, and timestamps.'
        },
        {
            id: 2,
            icon: ReportCreation,
            title: 'Report Creation and Customization',
            description: 'Design reports that match your client’s specific requirements, giving you complete flexibility and ensuring data relevance.'
        },
        {
            id: 3,
            icon: LiveData,
            title: 'Live Data for Constant Visibility',
            description: 'Access live, real-time reports submitted by your guards. Review, edit, and approve them instantly to keep clients informed and confident about their site’s safety.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'We’re really impressed with GuardsPro and its effortless management of our site’s security operations. Their advanced analysis found areas where security could be stronger and also prevented problems before they could spiral out of our hands.',
        name: 'Mark M.',
        org: 'Heights Pvt. Lmt.',
    },
}

export default data