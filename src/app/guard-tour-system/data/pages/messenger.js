import communicationNetwork from '@/assets/images/BOD/Messenger/communication-network-update.avif'
import virtualInteractions from '@/assets/images/BOD/Messenger/virtual-interactions-update.avif'
import sensitiveData from '@/assets/images/BOD/Messenger/sensitive-data-update.avif'
import collaborationBetweenGuards from '@/assets/images/Collaboration-Between-Guards-And-Admins.svg'
import multimediaAttachments from '@/assets/images/Multimedia-Attachments.svg'
import userAccess from '@/assets/images/User Access.svg'
import liveTeamCommunication from '@/assets/images/Live-Team-Communication.svg'
import multimediaInteractions from '@/assets/images/Multimedia-Interactions.svg'
import collaborationWithTeam from '@/assets/images/Collaboration-With-Team.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-05.png'
import heroImage from '@/assets/images/BOD/Messenger/Messenger-Banner-update.avif'
const data = {
    metaTitle: "Security Team Messaging App | Security Guard Management Platform | GuardsPro",
    metaDescription: "Communicate instantly with guards and supervisors using a secure messaging platform designed for security teams.",
    keywords: [
        "Security Team Communication",
        "Messenger App",
        "Real-Time Communication",
        "Secure Messenger",
        "GuardsPro",
        "GuardsPro Messenger",
    ],
    abstract: "Secure communication tool for security staff coordination.",

    hero: {
        title: 'Enable Seamless Communication Across Your Security Team',
        imageSrc: heroImage,
        highlightWord: 'Collaborate',
        description: "GuardsPro’s secure Messenger connects guards, supervisors, and back-office teams in real time, enabling instant updates, smoother coordination, and faster, on-site responses within a centralized communication platform.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Messenger.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: collaborationBetweenGuards,
            title: 'Enable Real-Time Communication Across Teams'
        },
        {
            id: 2,
            icon: multimediaAttachments,
            title: 'Bring Clarity To Your Texts With Multimedia Attachments'
        },
        {
            id: 3,
            icon: userAccess,
            title: <>Maintain Secure And Controlled <br /> Communication</>
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Centralize Team Communication Within A Secure, Unified Platform',
            description: 'Create a single communication hub for your security workforce across sites and shifts. Enable one-on-one, group, and site-specific conversations to improve coordination, reduce delays in sharing information, and support faster, informed decision-making.',
            bulletPoints: ['Connect guards and admins instantly across all sites', 'Enable faster coordination during critical situations', 'Improve response time with real-time communication'],
            image: communicationNetwork,
            alt: 'Coordination'
        },
        {
            id: 2,
            title: 'Enhance Communication With Rich Multimedia Messaging Support',
            description: 'Strengthen communication by sharing context through multimedia messaging. Guards can send photos, videos, audio notes, and location updates directly within chats—helping teams understand situations clearly, respond with greater accuracy, and improve incident reporting.',
            bulletPoints: ['Share images, videos, and audio directly in chats', 'Provide visual context for better decision-making', 'Improve clarity in incident communication'],
            image: virtualInteractions,
            alt: 'Reduce Silos'
        },
        {
            id: 3,
            title: 'Control Access And Safeguard Sensitive Operational Communication',
            description: "Maintain secure communication with role-based access permissions across your organization. Define who can start conversations, create groups, or send messages, ensuring sensitive information stays protected while keeping communication properly managed.",
            bulletPoints: ['Set permissions for chats and group creation', 'Restrict access based on roles and responsibilities', 'Ensure secure communication across all devices'],
            image: sensitiveData,
            alt: 'Audit-Ready'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Foster Seamless Collaboration Between Physical Security Teams",
        benefitsData: [{
            id: 1,
            icon: collaborationWithTeam,
            title: 'Continuous Collaboration With Team',
            description: 'GuardsPro Messenger enables real-time collaboration between guards and back-office users, ensuring seamless updates for the security team anytime, anywhere.'
        },
        {
            id: 2,
            icon: multimediaInteractions,
            title: 'Multimedia Interactions for Communication',
            description: 'Elevate chat clarity with multimedia interactions. GuardsPro boosts communication between guards and back-office users by sharing images, audio, and videos instantly.'
        },
        {
            id: 3,
            icon: liveTeamCommunication,
            title: 'Live Team Communication Across Devices',
            description: 'Stay connected with real-time team communication. GuardsPro Messenger enhances productivity and collaboration with chat across devices and platforms.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'You never know when and how minor issues could easily escalate into serious incidents on campuses. Fortunately for our security agency, we have found a reliable partner to share this accountability with. GuardsPro has significantly boosted the efficiency of our security operations.',
        name: 'Ethan Campbell',
        org: 'Hawk-Eye Protection Agency',
    },
}

export default data