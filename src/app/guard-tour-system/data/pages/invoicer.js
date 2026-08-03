import accurateEstimates from '@/assets/images/BOD/Invoicer/accurate-estimates.avif'
import createInvoices from '@/assets/images/BOD/Invoicer/create-invoices.avif'
import invoicingEfficiency from '@/assets/images/BOD/Invoicer/invoicing-efficiency.avif'
import itemsToBill from '@/assets/images/Items To Bill.svg'
import estimateAndConvert from '@/assets/images/Estimate And Convert.svg'
import invoicingSoftware from '@/assets/images/Invoicer-Features-Icon-3.svg'
import calculationQuickDelivery from '@/assets/images/Calculation and Quick Delivery.svg'
import invoicingProcess from '@/assets/images/Invoicing Process.svg'
import invoicingSolutions from '@/assets/images/Invoicing Solutions.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-13.png'
import heroImage from '@/assets/images/BOD/Invoicer/Invoice-Overview-update.avif'


const data = {
    metaTitle: "Security Guard Invoicing System | Security Guard Management Platform | GuardsPro",
    metaDescription: "Generate professional invoices, manage billing, and streamline payments for security services.",
    keywords: [
        "GuardsPro",
        "GuardsPro Invoicer",
        "Private Patrol Companies",
        "Invoicer",
        "Invoicing",
    ],
    abstract: "Automated invoicing and billing management system.",

    hero: {
        title: 'Automate Billing And Invoicing Processes With GuardsPro',
        imageSrc: heroImage,
        highlightWord: '',
        description: 'Create estimates, generate invoices, and track payments from a single platform designed to streamline billing, reduce delays, and improve cash flow efficiency. Keep your revenue cycle organized from start to finish.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Invoicer.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: itemsToBill,
            title: 'Create Estimates and Convert Them to Invoices in One Click',
        },
        {
            id: 2,
            icon: estimateAndConvert,
            title: <>Generate and Send <br /> Invoices from a Single <br /> Platform</>,
        },
        {
            id: 3,
            icon: invoicingSoftware,
            title: <>Add Multiple Billable Items with Flexible Pricing <br /> Options</>,
        },
        ],
    },

    // simplifyInvoicing: {
    //     title: "A Connected Workflow for Estimates, Invoices, and Payments",
    //     description: "Manage every step of your billing process in one streamlined flow—from creating estimates to generating invoices and tracking payments.",
    //     tabs: [
    //         {
    //             id: 1,
    //             title: "Estimates",
    //             description: "Provide clients with professional cost estimates and convert them into invoices seamlessly.",
    //             icon: InvoiceEstimateIcon
    //         },
    //         {
    //             id: 2,
    //             title: "Invoices",
    //             description: "Create and manage invoices easily.",
    //             icon: InvoiceEstimateInvocesIcon
    //         },
    //         {
    //             id: 3,
    //             title: "Items",
    //             description: "Add items or services to bill your clients.",
    //             icon: InvoiceEstimateItemsIcon
    //         }
    //     ],
    //     previewImage: InvoiceEstimates
    // },

    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Create Estimates and Convert Them Instantly to Professional Invoices',
            description: 'Generate accurate, professional estimates and convert them into invoices in one click—keeping your billing fast and consistent. Stay updated on approval status and maintain clear transparency with clients, without delays or manual follow-ups.',
            bulletPoints: ['Track estimate approvals and payment status', 'Export estimates as shareable PDFs', 'Convert estimates into invoices instantly'],
            image: accurateEstimates,
            alt: 'Billing Accuracy',
        },
        {
            id: 2,
            title: 'Create, Send, and Track Invoices with Reliable Data Accuracy',
            description: 'Automate invoice creation based on work hours and services. Send invoices instantly and track payments in real time for faster collections, improved cash flow, better billing accuracy, reduced manual follow-ups, and clearer financial visibility across all clients.',
            bulletPoints: ['Create invoices with multiple sites and service items', 'Send invoices instantly via email', 'Track partial or full payments via cash, credit, or debit'],
            image: createInvoices,
            alt: 'Payment Tracking',
        },
        {
            id: 3,
            title: 'Define Billing Items and Control Service Pricing for Consistent Billing',
            description: 'Create and manage a structured list of products and services with clear pricing and tax settings. Maintain consistency across all invoices by standardizing items, descriptions, and rates—ensuring every client is billed accurately and transparently.',
            bulletPoints: ['Create and manage products and services with predefined pricing', 'Add detailed descriptions to clearly define each billable item', 'Set items as taxable or non-taxable for accurate, compliant invoicing'],
            image: invoicingEfficiency,
            alt: 'Client-Friendly',
        },
        ],
    },
    actionableIntelligence: {
        heading: "Generate And Send Estimates & Invoices From A Single Platform",
        benefitsData: [{
            id: 1,
            icon: invoicingSolutions,
            title: 'Comprehensive Invoicing Solutions',
            description: 'GuardsPro provides a comprehensive invoicing solution designed for private patrol businesses. The software efficiently manages both estimation and invoicing for clients.'
        },
        {
            id: 2,
            icon: invoicingProcess,
            title: 'Efficient Invoicing Process',
            description: 'GuardsPro makes it easier for you to share the right piece of information with the clients, ensuring high-quality customer services are delivered every time.'
        },
        {
            id: 3,
            icon: calculationQuickDelivery,
            title: 'Automated Calculation and Quick Delivery',
            description: 'Speed up invoice creation and delivery by automating invoice calculations directly from timesheets. Improve billing efficiency with invoices available in multiple currencies.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'From tracking guards to managing reports, GuardsPro has simplified everything for us. The improved visibility and accuracy have strengthened both internal accountability and client confidence.',
        name: 'Derrick J.',
        org: 'Frontline Security Solutions',
    },
}

export default data