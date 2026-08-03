import payrollProcessing from '@/assets/images/BOD/Payroll/payroll-processing.avif'
import payrollHistory from '@/assets/images/BOD/Payroll/payroll-history.avif'
import fairlyCompensated from '@/assets/images/BOD/Payroll/fairly-compensated.avif'
import simplifyAndExpedite from '@/assets/images/Payroll-Features-Icon-1.svg'
import integrateWithPayroll from '@/assets/images/Integrate With Payroll.svg'
import accuratelyAndEliminate from '@/assets/images/Accurately And Eliminate.svg'
import automationIntegration from '@/assets/images/Automation & Integration.svg'
import workHourTracking from '@/assets/images/Work Hour Tracking.svg'
import payrollPrecision from '@/assets/images/Payroll Precision.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-10.png'
import heroImage from '@/assets/images/BOD/Payroll/payrollHeroImage-update.avif'
const data = {
    metaTitle: "Security Guard Payroll Software | Security Guard Management Platform | GuardsPro",
    metaDescription: "Simplify payroll processing for security companies with automated pay calculations and timesheet integration.",
    keywords: [
        "Payroll Management",
        "Payroll Processing",
        "GuardsPro Payroll",
        "GuardsPro",
        "Financial Management",
    ],
    abstract: "Payroll management system for security workforce payments.",

    hero: {
        title: 'Streamline Guard Payroll Processing With GuardsPro',
        imageSrc: heroImage,
        highlightWord: '',
        description: "Manage guard wages, payroll cycles, and payment records through a unified system designed for security operations. Automate calculations, apply structured pay rules, and maintain complete payroll visibility across all work periods.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Payroll.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: simplifyAndExpedite,
            title: 'Reduce payroll processing time with streamlined workflows'
        },
        {
            id: 2,
            icon: integrateWithPayroll,
            title: <>Connect to payroll <br /> systems in one-click <br /> integrations</>
        },
        {
            id: 3,
            icon: accuratelyAndEliminate,
            title: <>Ensure accurate <br /> calculations and eliminate <br /> manual errors</>
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Run Structured Payroll Cycles With Accurate Guard Time Mapping',
            description: 'Process payroll by selecting guards and defining exact pay periods, ensuring every shift is accounted for through synchronized attendance data. GuardsPro automatically calculates worked hours and prepares payroll summaries ready for approval or export.',
            bulletPoints: ['Select individual guards or entire teams for payroll runs', 'Pull attendance and archived shift data into payroll calculations', 'Define precise pay periods using date and time ranges'],
            image: payrollProcessing,
            alt: 'Trustworthy Totals'
        },
        {
            id: 2,
            title: 'Generate Payroll Reports and Access Complete Payment History',
            description: "Create export-ready payroll outputs and maintain a full record of past payroll cycles for auditing and financial tracking. Every payroll run is stored with total hours, earnings, and detailed breakdowns for transparency and verification.",
            bulletPoints: ['Export payroll reports in PDF and Excel formats', 'Access historical payroll cycles anytime', 'Drill down into guard-level wage and hour details'],
            image: payrollHistory,
            alt: 'Flexible Rules'
        },
        {
            id: 3,
            title: 'Configure Overtime Rules and Automate Accurate Pay Calculations Across Shifts',
            description: 'Set clear overtime structures across different schedules, guard assignments, and working conditions to ensure consistent wage calculation. GuardsPro automates pay processing using configurable multipliers, eliminating calculation errors in payroll execution.',
            bulletPoints: ['Set overtime multipliers (e.g., 1.2x, 1.5x, 2x base pay)', 'Apply rules based on daily or weekly working thresholds', 'Assign pay structures by guard or organization-wide policy'],
            image: fairlyCompensated,
            alt: 'Export & Integrate'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Make Payroll Processing Simpler And Faster With GuardsPro Payroll",
        benefitsData: [{
            id: 1,
            icon: payrollPrecision,
            title: 'Effortless Payroll Precision',
            description: 'GuardsPro guard tour system ensures precise payroll processing, while seamless integration with your payroll software guarantees accuracy and reliability.'
        },
        {
            id: 2,
            icon: workHourTracking,
            title: 'Real-Time Work Hour Tracking',
            description: "Streamline work hour tracking with GuardsPro's automated timesheet system for effortless payroll creation. Export data conveniently as PDFs or Excel files on-the-go."
        },
        {
            id: 3,
            icon: automationIntegration,
            title: 'Effortless Automation & Integration',
            description: 'Experience seamless integration with payroll software such as Quickbooks, Gusto, ADP Workforce, and Paychex through GuardsPro and effortlessly generate reports with just a click.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'What stands out about GuardsPro is how seamlessly it fits into our workflow. Report accuracy, guard coordination, and client communication have all improved since we started using it. It’s become a core part of our operations.',
        name: 'Dean P.',
        org: 'SentinelGuard Protection',
    },
}

export default data