import detailedTimeLogs from '@/assets/images/BOD/Time-Clock/detailed-time-logs-update.avif'
import gainInsight from '@/assets/images/BOD/Time-Clock/gain-insight-update.avif'
import breakManagement from '@/assets/images/BOD/Time-Clock/stremline-break-newupdate.avif'
import automateClockInsOuts from '@/assets/images/Automate-Clock-InsOuts.svg'
import clockData from '@/assets/images/Converting-Guard-Clock-Data.svg'
import payrollAccuracy from '@/assets/images/Payroll-Accuracy.svg'
import clockInOutEnforcement from '@/assets/images/ClockInOut-Enforcement.svg'
import billingAndPayroll from '@/assets/images/Billing-And-Payroll.svg'
import effortlessTimeManagement from '@/assets/images/Effortless-Time-Management.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-04.png'
import heroImage from '@/assets/images/BOD/Time-Clock/TimeClockHeroImage-update.avif'

import TimeclockImage from '@/assets/images/BOD/Time-Clock/Time-Clock-Image-update.avif'
import DetailedTimelogs from '@/assets/images/Detailed-Time-logs.svg'
import CustomizeBreaks from '@/assets/images/CustomizeBreaks.svg'
import AccurateTimeCards from '@/assets/images/Accurate-Time-Cards.svg'

const data = {
    metaTitle: "Security Guard Time Clock| Security Guard Management Platform | GuardsPro",
    metaDescription: "Track guard attendance, clock-ins, and shift hours with an automated time clock system for security teams.",
    keywords: [
        "Time Tracking",
        "Time Clock",
        "Workforce Management",
        "GuardsPro",
        "GuardsPro Time Clock",
    ],
    abstract: "Digital time clock system for tracking guard attendance and shifts.",

    hero: {
        title: 'Record Guard Work Hours Digitally With GuardsPro Time Clock',
        imageSrc: heroImage,
        highlightWord: 'Time Clock',
        description: "Track guards’ working hours, overtime, attendance, and time-off records in one place. Convert shift activity into organized timesheets and reduce manual effort in payroll preparation while keeping records clear and consistent.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Time+Clock+Final+Video.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: automateClockInsOuts,
            title: 'Capture clock-in and clock-out actions without manual entry delays'
        },
        {
            id: 2,
            icon: clockData,
            title: "Convert guard shift records into timesheets automatically"
        },
        {
            id: 3,
            icon: payrollAccuracy,
            title: 'Improve payroll accuracy using precise recorded work hours'
        },
        ],
    },

    timeClockFeatures: {
        label: "Time Clock",
        title: "Track Every Shift With Digital Time Records",
        description: "Capture clock-ins, clock-outs, and shift activity through digital entries that reduce errors and keep attendance consistent. Each shift is logged with clear timestamps and break details for easy payroll review.",
        button: "View Details",
        image: TimeclockImage,
        features: [
            {
                id: 1,
                icon: DetailedTimelogs,
                title: "Detailed Time logs",
                description: "Capture shift activity with clock-ins, clock-outs, GPS tracking, and editable entries.",
            },
            {
                id: 2,
                icon: AccurateTimeCards,
                title: "Accurate Time Cards",
                description: "View approved shift summaries with total hours and complete work history per guard.",
            },
            {
                id: 3,
                icon: CustomizeBreaks,
                title: "Customize Breaks",
                description: "Set break rules with fixed durations, paid or unpaid types, and shift application.",
            },
        ],
    },

    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Review Guard Shift Activity Through Digital Time Logs Entries',
            description: 'Replace manual attendance entries with mobile-based clock-in and clock-out actions. Guards record shift activity directly from their devices, while supervisors receive detailed logs covering full shift timelines and break activity for each assignment.',
            bulletPoints: ['View clock-in and clock-out entries with system-generated labels', 'Enable GPS-based tracking at shift start and end points', 'Add notes, edit entries, or remove logs when required'],
            image: detailedTimeLogs,
            alt: 'Accurate Punches'
        },
        {
            id: 2,
            title: 'Access Complete Guard Shift Records Through Consolidated Time Cards',
            description: 'Access complete shift records with working hours and break details presented in a single view designed for payroll review and accurate reporting across all assignments and locations. Each time card brings together approved entries and total hours worked for easy reference.',
            bulletPoints: ["Access approved shift entries directly from time cards", 'Track total worked hours across all assigned shifts', 'Reduce mismatches in recorded and approved shift data'],
            image: gainInsight,
            alt: 'Approval Workflow'
        },
        {
            id: 3,
            title: "Configure Guard Break Rules for Reliable Shift Coverage Across Sites",
            description: "Set break rules that align with site requirements while maintaining steady shift coverage and reducing disruption during active working hours. Break settings ensure each guard follows defined durations and timing rules across all assignments.",
            bulletPoints: ["Assign break durations based on role or site requirements", "Allow automated or manual break start and end options", 'Maintain break tracking consistency across all shifts'],
            image: breakManagement,
            alt: 'Insights'
        },
        ],
    },
    actionableIntelligence: {
        heading: "A Time Clock Module Designed For Maximize Automation",
        benefitsData: [{
            id: 1,
            icon: effortlessTimeManagement,
            title: 'Effortless Time Management',
            description: "Effortlessly monitor guards' billable hours on client sites with automated precision, while also accessing guard clock-in and out notes and comments for enhanced insights."
        },
        {
            id: 2,
            icon: billingAndPayroll,
            title: 'Revolutionize Billing And Payroll',
            description: "GuardsPro's online time tracking system revolutionizes billing and payroll processes. Slash processing time significantly, minimizing errors and making payroll remarkably efficient."
        },
        {
            id: 3,
            icon: clockInOutEnforcement,
            title: 'Geofence-Driven Clock In/Out Enforcement',
            description: "Limit time tracking through automatic clock-in and clock-out at client's post sites using the GuardsPro geofence technology for guaranteed precise attendance records."
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'GuardsPro has completely streamlined how we manage our guards across multiple sites. The live tracking and reporting features give us the visibility we were missing for years. Our clients have noticed the improvement too.',
        name: 'Renee L.',
        org: 'IronGate Protective Services',
    },
}

export default data