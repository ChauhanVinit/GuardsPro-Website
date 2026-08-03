import AmInvoice from '@/assets/images/Branch-Efficiency-Icon.svg'
import AmMultiple from '@/assets/images/Branch-Operation-Icon.svg'
import Amsoftware from '@/assets/images/Accross-All-Banches-Icon.svg'
import heroImage from '@/assets/images/BOD/Branch-Manager/Branch-Manager-Banner.avif'
import InvicerGuard from '@/assets/images/Invoicer-guard.svg'

import TailoredReports from '@/assets/images/Asset-Overview.svg'
import ReportCreation from '@/assets/images/Asset-Activity-Logs.svg'
import LiveData from '@/assets/images/Asset-Equipment-control.svg'
import DigitleSigning from '@/assets/images/BOD/Branch-Manager/Branch-Manager-Accross-Branches.avif'
import TrackAgreements from '@/assets/images/BOD/Branch-Manager/Branch-Manager-New-Branches.avif'

const data = {
    metaTitle: "Branch Manager| Security Guard Management Platform | GuardsPro",
    metaDescription: "Track uniforms, devices, and security equipment with a centralized asset management system.",
    keywords: [
        
    ],
    abstract: "Tool for managing and tracking security assets.",

    hideVideo: true,
    hero: {
        title: "Centralized Control For Managing And Monitoring All Branches",
        imageSrc: heroImage,
        highlightWord: '',
        description: "GuardsPro’s Branch Manager lets you view, organize, and manage all your branches from a single dashboard. Access key details, monitor status, and maintain a clear, structured overview of your entire branch network.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: AmMultiple,
            title: 'Easily Manage And Organize All Branches'
        },
        {
            id: 2,
            icon: AmInvoice,
            title: 'Maintain Structured And Consistent Operations'
        },
        {
            id: 3,
            icon: Amsoftware,
            title: 'Access Real-Time Branch Data And Status'
        },
        ],
    },

    AssetSection: {
        mediaContentData: [
        {
            id: 1,
            title: "Centralized Visibility And Control Across All Branches In One Dashboard",
            description: "Get a clear, organized view of all your branches from a single, unified dashboard. Access key details like location, contact information, and operational status in real time to stay informed, improve coordination, and maintain complete control over your entire branch network.",
            image: DigitleSigning,
            bulletPoints: 
            [
                'View all branches in a structured, easy-to-navigate list', 
                'Monitor branch status (Active/Canceled) in real time', 
                'Access details including address, email, and phone number'
            ],
        },
        {
            id: 2,
            title: "Set Up New Branches With Structured And Guided Onboarding",
            description: "Easily add new branches with a simple, step-by-step setup process. Capture all essential details, choose the right plan, and activate your branch through a secure payment flow to ensure everything is set up accurately and efficiently from the start.",
            image: TrackAgreements,
            bulletPoints: 
            [
                'Add branch details- name, address, contact info, and timezone', 
                'Select plans and enable modules based on your needs', 
                'Complete setup with secure payment options'
            ],
        },
        ],
    },

    actionableIntelligence: {
        heading: "Simplify Branch Management With Centralized Control",
        benefitsData: [{
            id: 1,
            icon: TailoredReports,
            title: 'Centralization of Branch Management',
            description: 'Manage all branches from a single platform and eliminate operational silos. GuardsPro ensures everything stays connected, organized, and easy to control'
        },
        {
            id: 2,
            icon: ReportCreation,
            title: 'A Scalable And Structured Branch System',
            description: 'Grow your operations with a system designed for scalability. Maintain structure and clarity while expanding across multiple locations.'
        },
        {
            id: 3,
            icon: LiveData,
            title: 'Secure And Controlled Branch Handling',
            description: 'Maintain data integrity with controlled branch actions. Branch deletion is restricted, ensuring better security, accountability, and system stability'
        },

        ],
    },


    customerTestimonial: {
        image: InvicerGuard,
        quote: 'From tracking guards to managing reports, GuardsPro has simplified everything for us. The improved visibility and accuracy have strengthened both internal accountability and client confidence.',
        name: 'Derrick J.',
        org: 'Frontline Security Solutions',
    },

}

export default data