import comprehensiveReporting from '@/assets/images/BOD/Analytics/comprehensive-reporting.avif'
import schedulingOverview from '@/assets/images/BOD/Analytics/scheduling-overview.avif'
import invoiceProcessing from '@/assets/images/BOD/Analytics/Monitor-Financial-Insights.avif'
import Insights from '@/assets/images/Insights.svg'
import realTimeGraphs from '@/assets/images/Real-Time-Graphs.svg'
import promptActions from '@/assets/images/Prompt-Actions.svg'
import incidentAnalysis from '@/assets/images/Incident-Analysis.svg'
import guardOperations from '@/assets/images/Guard-Operations.svg'
import informedDecisions from '@/assets/images/Informed-Decisions.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-06.png'
import analyticsVideo from '@/assets/images/analytics-vid.png'
import heroImage from '@/assets/images/BOD/Analytics/Analytic-Banner-update.avif'

import EstimateImage from '@/assets/images/BOD/Analytics/Estimates-Image.avif'
import EstimateReportIcon from '@/assets/images/Estimate-Report-Icon.svg'
import EstimateScheduleIcon from '@/assets/images/Estimate-Schedule-Icon.svg'
import EstimateInvoiceIcon from '@/assets/images/Estimate-Invoice-Icon.svg'

const data = {
    metaTitle: "Security Guard Analytics | Security Guard Management Platform | GuardsPro",
    metaDescription: "Turn security data into insights with advanced analytics dashboards that improve operational efficiency.",
    keywords: [
        
    ],
    abstract: "Data analytics tools for monitoring security performance and trends.",
    
    hero: {
        title: "Analyze and Optimize Security Operations with GuardsPro Analytics",
        imageSrc: heroImage,
        highlightWord: '',
        description: "Turn raw security data into actionable intelligence. GuardsPro Analytics gives you visibility across incidents, schedules, sites, and guard performance-helping you make smarter security decisions.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/analytic-2.webm",
        type: "video/webm",
        image: analyticsVideo
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: Insights,
            title: 'Enhance Your Decision-Making Process With Predictive Insights'
        },
        {
            id: 2,
            icon: realTimeGraphs,
            title: 'Analyze In Depth With Data Visualization And Real-Time Graphs'
        },
        {
            id: 3,
            icon: promptActions,
            title: 'Identify Emerging Trends And Prompt Actions Based On Them'
        },
        ],
    },

    estimateSection: { 
        headingTag: "Analytics",
        heading: "Turn Data Into Security Strategies With GuardsPro Analytics", 
        description: "Use powerful analytics dashboards to uncover operational patterns, improve visibility, and drive smarter security decisions across your entire workforce, while identifying risks early, optimizing performance, and strengthening overall site accountability.", 
        image: EstimateImage, 
        cards: [ 
            { 
                id: 1, 
                icon: EstimateReportIcon, 
                title: "Report", 
                description: "Track incident trends, report status, and key performance metrics to quickly identify issues, monitor activity, and improve response efficiency.", 
            }, 
            { 
                id: 2, 
                icon: EstimateScheduleIcon, 
                title: "Schedule", 
                description: "View approved shift summaries with total hours and complete work history per guard.", 
            }, 
            { 
                id: 3, 
                icon: EstimateInvoiceIcon, 
                title: "Site and Guards", 
                description: "Set break rules with fixed durations, paid or unpaid types, and shift application.", 
            } 
        ] 
    },

    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Real-Time Operational Intelligence Across Your Entire Security Network',
            description: 'Gain a complete view of day-to-day security performance with unified dashboards that bring together incidents, reports, tasks, tours, and alerts. Identify trends early, reduce blind spots, and improve overall operational control across every site.',
            bulletPoints: ['Track incidents, reports, tasks, and site tours in real time', 'Monitor idle alerts, panic alerts, and operational exceptions', 'Identify recurring patterns and performance trends instantly'],
            image: comprehensiveReporting,
            alt: 'Analytics Overview'
        },
        {
            id: 2,
            title: 'Workforce & Schedule Performance Insights That Improve Accountability',
            description: "Understand how your security workforce is performing with detailed schedule analytics. Compare planned schedules with actual on-ground execution to improve attendance accuracy, shift coverage consistency, and overall workforce reliability across sites.",
            bulletPoints: ['Monitor late shows, no-shows, and shift confirmations', 'Compare scheduled hours vs worked hours for accuracy', 'Track time-off requests and shift exchanges in real time'],
            image: schedulingOverview,
            alt: 'Site KPIs'
        },
        {
            id: 3,
            title: 'Site and Guard-Level Analytics for Complete Performance Visibility',
            description: 'Evaluate security performance at both site and individual guard levels with detailed operational insights. Measure productivity, compliance, and activity trends over time to ensure consistent service quality, and improved performance across all operations.',
            bulletPoints: ['Analyze performance by site and individual guard', 'Track tours, tasks, reports, and attendance behavior', 'Compare performance to identify gaps and improvements'],
            image: invoiceProcessing,
            alt: 'Visual Reporting'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Gain Insights Into Effectiveness Of Security Operations With Analytics",
        benefitsData: [{
            id: 1,
            icon: informedDecisions,
            title: 'Actionable Insights for Informed Decisions',
            description: 'Optimize your reporting process with GuardsPro, ensuring powerful benchmarking. Our reports support photos, GPS locations, and time stamps for comprehensive documentation.'
        },
        {
            id: 2,
            icon: guardOperations,
            title: 'Streamlined Security Guard Operations',
            description: 'Streamline complex data effortlessly with GuardsPro Analytics, optimizing security guard operations through user-friendly data management.'
        },
        {
            id: 3,
            icon: incidentAnalysis,
            title: 'In-Depth Incident Analysis',
            description: 'Assess the effectiveness of your security measures by examining schedule details and incident reports with GuardsPro Analytics, offering comprehensive insights.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'Guardspro has empowered our guards to effectively manage disruptive situations caused by students and outsiders alike, ensuring campus operations can run uninterrupted.',
        name: 'Celeste A.',
        org: 'Campus Security Services',
    },
}

export default data