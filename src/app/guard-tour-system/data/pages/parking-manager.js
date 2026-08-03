import parkingSecurity from '@/assets/images/parking-security.png'
import comprehensiveProfiles from '@/assets/images/comprehensive-profiles.png'
import absolutePrecision from '@/assets/images/Overview-03.png'
import areaAndLots from '@/assets/images/Area-And-Lots.svg'
import vehicleProfiles from '@/assets/images/Vehicle-Profiles.svg'
import customIncident from '@/assets/images/Custom-Incident.svg'
import complianceAssurance from '@/assets/images/Compliance-Assurance.svg'
import managementSolution from '@/assets/images/Parking-Management-Solution.svg'
import parkingManagement from '@/assets/images/Parking-Management.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-07.png'
import heroImage from '@/assets/images/Parking-Banner-update.png'
const data = {
    metaTitle: "Parking Manager Software | Security Guard Management Platform | GuardsPro",
    metaDescription: "Manage parking operations, monitor vehicles, and enforce parking policies with security parking management software.",
    keywords: [
        "Parking Management System",
        "Parking Manager",
        "Parking Operations",
        "Real-Time Monitoring",
        "GuardsPro",
        "GuardsPro Parking Manager",
    ],
    abstract: "System for managing and monitoring parking operations.",

    hero: {
        title: 'Simplify Parking Operations Across All Your Client Sites',
        imageSrc: heroImage,
        highlightWord: '',
        description: 'GuardsPro Parking Manager helps you manage parking spaces, vehicle access, and on-site activity from one centralized platform. Improve visibility, reduce conflicts, and maintain better control over parking operations.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Parking-Manager.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: areaAndLots,
            title: 'Easily create customized parking areas and structured lots'
        },
        {
            id: 2,
            icon: vehicleProfiles,
            title: 'Import contact details as well as vehicle records effortlessly'
        },
        {
            id: 3,
            icon: customIncident,
            title: 'Design tailored incident types for accurate reporting'
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Design and Organize Parking Areas and Lots With Flexible Configuration Tools',
            description: "Manage how parking spaces are structured and assigned across each site using adaptable configuration options. Create multiple parking areas and divide them into clearly defined lots based on client needs, allowing better on-ground coordination.",
            bulletPoints: ['Configure multiple parking zones based on client and site', 'Create and assign parking lots to vehicles or contacts with ease', 'Improve space utilization and reduce unused or misallocated spots'],
            image: parkingSecurity,
            alt: 'Parking Security'
        },
        {
            id: 2,
            title: 'Maintain Complete and Structured Records for Vehicles and Contacts',
            description: 'Keep all vehicle and contact information organized within a centralized system designed for operational accuracy. Add or import records easily and ensure every entry stays updated, accessible, and well-documented to support daily parking activities and decision-making.',
            bulletPoints: ['Keep organized databases for vehicles and parking contacts', 'Attach images, documents, and field notes for each record', 'Improve accuracy and reliability of stored parking information'],
            image: comprehensiveProfiles,
            alt: 'Comprehensive Profiles'
        },
        {
            id: 3,
            title: 'Capture and Manage Parking Incidents With Custom Reporting Workflows',
            description: 'Record parking-related issues using structured reporting tools designed for operational clarity and consistency. Create custom incident types and ensure every situation is documented in detail, supporting faster follow-ups and more effective resolution across sites.',
            bulletPoints: ['Record incidents with detailed notes and supporting images', 'Create custom incident types for different parking scenarios', 'Analyze recurring issues to improve operational decision-making'],
            image: absolutePrecision,
            alt: 'Absolute Precision'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Make Parking Management Hassle-Free And Effortless",
        benefitsData: [{
            id: 1,
            icon: parkingManagement,
            title: 'Centralization of Parking Management',
            description: 'GuardsPro Parking Manager offers a solution to centralize parking management. Everything can be managed from one platform, from parking areas to receiving incident reports.'
        },
        {
            id: 2,
            icon: managementSolution,
            title: 'A Tailored Parking Management Solution',
            description: 'Optimize operations with customized parking areas & lots, contact & vehicle profiles, as well as incident types. Streamline processes for enhanced efficiency and compliance.'
        },
        {
            id: 3,
            icon: complianceAssurance,
            title: 'Insights And Compliance Assurance',
            description: 'Get real-time vehicle insights in parking lots with GuardsPro Parking Manager. Efficiently manage client contacts, vehicle, QR labels, and various incident types for streamlined operations.'
        },
        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'Thanks to GuardsPro, we’ve witnessed a significant enhancement in our campus security measures and a safer environment for students and staff.  Specifically, its Visitor Manager has become our guards’ favorite feature, ensuring only authorized individuals are on-site.',
        name: 'Sam H.',
        org: 'Holt Protection Services',
    },
}

export default data