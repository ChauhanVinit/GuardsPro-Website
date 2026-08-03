import DocSignBanner from '@/assets/images/BOD/DocuSIgn/DocSign-Banner-update.avif'
import DigitleSigning from '@/assets/images/BOD/DocuSIgn/Digitle-Signing.avif'
import TrackAgreements from '@/assets/images/BOD/DocuSIgn/Track-Agreements.avif'
import CentralizedDocumentControl from '@/assets/images/BOD/DocuSIgn/Centralized-Document-Control.avif'
import AmInvoice from '@/assets/images/AM-Invoice.svg'
import AmMultiple from '@/assets/images/AM-Multiple-Items.svg'
import Amsoftware from '@/assets/images/AM-Invoicing-Software.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-13.png'
import invoicingSolutions from '@/assets/images/Invoicing Solutions.svg'
import calculationQuickDelivery from '@/assets/images/Calculation and Quick Delivery.svg'
import invoicingProcess from '@/assets/images/Invoicing Process.svg'

const data = {
    metaTitle: "DocuSign for Security Teams | Security Guard Management Platofrm| GuardsPro",
    metaDescription: "Securely sign contracts, reports, and documents with built-in digital signing for security operations.",
    keywords: [
        
    ],
    abstract: "Secure digital document signing system for security businesses.",

    hideVideo: true,
    hero: {
        title: "Digitize Security Agreements With GuardsPro’s DocuSign",
        imageSrc: DocSignBanner,
        highlightWord: '',
        description: "Send, sign, and securely manage contracts, client agreements, and internal documents directly from your GuardsPro back-office dashboard.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: AmMultiple,
            title: 'Agreement Signing Between Admins & Guards' 
        },
        {
            id: 2,
            icon: AmInvoice,
            title: 'Send And Sign Documents Anytime, Anywhere'
        },
        {
            id: 3,
            icon: Amsoftware,
            title: 'Maintain Control Over Every Signed Document'
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Establish A Secure Digital Signing Process For Security Operations',
            description: 'Move beyond paperwork and manual signatures. GuardsPro eSign allows you to send agreements, collect legally binding electronic signatures, and securely store documents — all within your existing GuardsPro back-office dashboard.',
            bulletPoints: ['Eliminate printing, scanning, and physical storage', 'Track signing status in real-time', 'Reduce administrative delays and manual follow-ups'],
            image: DigitleSigning,
            alt: 'Digitle Signing',
        },
        {
            id: 2,
            title: 'Send And Track Agreements With Complete Visibility',
            description: 'Send contracts, NDAs, post orders, compliance documents, or employment agreements in just a few clicks. Know exactly when documents are opened, viewed, and signed — without chasing emails or phone calls.',
            bulletPoints: ['Monitor document status from sent to signed', 'Receive instant notifications on completion', 'Maintain a clear audit trail for every agreement'],
            image: TrackAgreements,
            alt: 'Track Agreements',
        },
        {
            id: 3,
            title: 'Maintain Secure Access And Centralized Document Control',
            description: 'GuardsPro ensures that only authorized users can send, access, or manage agreements. Control permissions, safeguard sensitive data, and keep every signed document organized within one secure system.',
            bulletPoints: ['Assign role-based access controls', 'Restrict editing or viewing permissions', 'Access agreements anytime across devices and locations'],
            image: CentralizedDocumentControl,
            alt: 'Centralized Document Control',
        },
        ],
    },
    actionableIntelligence: {
        heading: "Foster Seamless Agreement Management Across Your Organization",
        benefitsData: [{
            id: 1,
            icon: invoicingSolutions,
            title: 'Real-Time Signing Across Devices',
            description: 'Collect electronic signatures from desktops, tablets, or mobile devices — making it convenient for clients and guards to sign anytime, anywhere.'
        },
        {
            id: 2,
            icon: invoicingProcess,
            title: 'Organized Digital Document Storage',
            description: 'Access all signed agreements from a single dashboard without searching through emails or physical files.'
        },
        {
            id: 3,
            icon: calculationQuickDelivery,
            title: 'Faster Client And Guard Onboarding',
            description: 'Speed up onboarding by eliminating paperwork delays and ensuring required documents are signed promptly.'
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