import guardsproDispatcher from '@/assets/images/BOD/Dispatcher/guardspro-dispatcher.avif'
import guardDispatcherCommunication from '@/assets/images/BOD/Dispatcher/guard-dispatcher-communication.avif'
import intuitiveApp from '@/assets/images/BOD/Dispatcher/Overview-03.avif'
import clientSites from '@/assets/images/Client-Sites.svg'
import ticket from '@/assets/images/Ticket.svg'
import realTimeVisibility from '@/assets/images/Real-Time-Visibility.svg'
import statusUpdates from '@/assets/images/Tracking and Status Updates.svg'
import managementWindow from '@/assets/images/Management In One Window.svg'
import dispatchManagement from '@/assets/images/Centralized Dispatch Management.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-09.png'
import heroImage from '@/assets/images/BOD/Dispatcher/DispatcherHeroImage-update.avif'
const data = {
    metaTitle: "Security Guard Dispatcher | Security Guard Management Platform | GuardsPro",
    metaDescription: "Coordinate guards, incidents, and patrol responses with a powerful security dispatch management system.",
    keywords: [
        "Security Dispatch Operations",
        "Dispatcher",
        "GuardsPro",
        "GuardsPro Dispatcher",
    ],
    abstract: "Dispatch system for coordinating security staff and incidents.",

    hero: {
        title: 'Accelerate Security Dispatch Operations with GuardsPro ',
        imageSrc: heroImage,
        highlightWord: '',
        description: "Handle high volumes of dispatch calls with GuardsPro Dispatcher. Create, assign, and monitor incident tickets in real time to improve response times, strengthen guard coordination, and ensure faster emergency resolution.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Dispatcher+.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: clientSites,
            title: <>Manage All Dispatch Calls From One Central <br /> Dashboard</>
        },
        {
            id: 2,
            icon: ticket,
            title: 'Assign Guards And Track Responses In Real Time Efficiently'
        },
        {
            id: 3,
            icon: realTimeVisibility,
            title: 'Monitor Active Dispatch Tickets With Live Status Updates'
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Review Active Dispatch Progress Across Assigned  On-Site Incidents',
            description: 'Effortlessly log incoming dispatch requests from multiple client locations in one centralized system. Ensure every incident is accurately documented, properly categorized, and instantly routed to the appropriate response team without delay or confusion.',
            bulletPoints: ['View all dispatch requests from one dashboard', 'Create detailed tickets for every incoming call', 'Assign multiple guards instantly for faster response'],
            image: guardsproDispatcher,
            alt: 'Dispatch Faster'
        },
        {
            id: 2,
            title: 'Create Structured Dispatch Tickets and Assign Security Guards Instantly',
            description: 'Generate comprehensive dispatch tickets with complete incident details in a structured format, ensuring accurate incident capture from the start, and assign guards based on availability, skill set, or location for immediate on-site action and faster response execution.',
            bulletPoints: ['Assign guards based on real-time availability and proximity', 'Define priority levels for urgent response handling', 'Add internal notes to improve operational clarity'],
            image: guardDispatcherCommunication,
            alt: 'Live Status'
        },
        {
            id: 3,
            title: 'Gain Complete Dispatch Control with Real-Time Field Updates',
            description: 'Stay fully informed across every active dispatch with live operational updates. Monitor guard movement, track ticket progress, and respond to on-ground changes instantly while maintaining clear coordination between dispatchers and field teams.',
            bulletPoints: ['Receive real-time status updates directly from the field', 'Share updates, instructions, and notes within dispatch tickets', 'Edit, reassign, or close dispatch tickets in just a few clicks'],
            image: intuitiveApp,
            alt: 'Close The Loop'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Respond To Emergencies In Real-Time With GuardsPro Dispatcher",
        benefitsData: [{
            id: 1,
            icon: dispatchManagement,
            title: 'Centralized Dispatch Management',
            description: 'Centralize and update dispatch calls from various sources with GuardsPro Dispatcher. Streamline security operations and ensure prompt emergency response.'
        },
        {
            id: 2,
            icon: managementWindow,
            title: 'Dispatch Management in One Window',
            description: 'Access and manage dispatch information seamlessly through a unified interface with GuardsPro. Easily assign dispatch tickets to multiple guards for streamlined coordination.'
        },
        {
            id: 3,
            icon: statusUpdates,
            title: 'Real-Time Tracking and Status Updates',
            description: "Leverage GuardsPro's advanced guard management system to monitor guards' real-time on-site status and receive live updates within the ticket, improving emergency response effectiveness."
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'The level of transparency GuardsPro has brought to our operations is unmatched. Incident handling and communication have become significantly faster, helping us maintain high service quality without extra effort.',
        name: 'Elena R.',
        org: 'FortWatch Security Solutions',
    },
}

export default data