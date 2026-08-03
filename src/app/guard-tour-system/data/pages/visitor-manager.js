import detailedProfile from '@/assets/images/BOD/Visitor-Manager/detailed-profile-update.avif'
import effortlesslyAdd from '@/assets/images/BOD/Visitor-Manager/effortlessly-add-update.avif'
import comprehensiveOverview from '@/assets/images/BOD/Visitor-Manager/comprehensive-overview-update.avif'
import workLifeBalance from '@/assets/images/Work-Life Balance for Guards.svg'
import ensureVisitorsPrivacy from '@/assets/images/Ensure Visitors Privacy.svg'
import aidRapidVisitor from '@/assets/images/Aid Rapid Visitor.svg'
import visitorsProfiles from '@/assets/images/Visitors-Profiles.svg'
import profilesManagement from '@/assets/images/Visitor Profiles for Management.svg'
import multiLocationMonitoring from '@/assets/images/Multi-Location Monitoring.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-12.png'
import heroImage from '@/assets/images/BOD/Visitor-Manager/VisitorHeroImage-update.avif'
const data = {
    metaTitle: "Visitor Management System | Security Guard Management Platform | GuardsPro",
    metaDescription: "Register, monitor, and manage visitors efficiently with a secure visitor management platform.",
    keywords: [
        "Visitor Management",
        "Visitor Manager",
        "Vehicle Management System",
        "GuardsPro",
        "GuardsPro Visitor Manager",
    ],
    abstract: "Visitor registration and tracking system for facilities.",

    hero: {
        title: 'Streamline Visitor Management And Take Control of  Site Access',
        imageSrc: heroImage,
        highlightWord: '',
        description: 'Enhance safety, compliance, and transparency with GuardsPro’s Visitor Manager. Digitally record visitor details, monitor vehicle entries, and simplify check-in and check-out processes — ensuring complete control over site access and accountability at every step.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Visitor+Manager.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: visitorsProfiles,
            title: 'Record and Access Visitor and Vehicle Profiles In One Place'
        },
        {
            id: 2,
            icon: ensureVisitorsPrivacy,
            title: 'Ensure Visitor Data Privacy with Role-Based Access Control'
        },
        {
            id: 3,
            icon: aidRapidVisitor,
            title: 'Enable Faster Emergency Response with Real-time Visitor Visibility'
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Capture, Verify, and Maintain Detailed Visitor Profiles Across Sites',
            description: "Enhance site security with a centralized visitor database. Capture detailed visitor information and instantly access records—including visit history, status, and purpose—for complete on-site visibility and improved operational awareness across all your locations.",
            bulletPoints: ['Capture visitor photos and ID proof for accurate verification', 'Check in returning visitors instantly without duplicate entries', 'Flag suspicious individuals to prevent unauthorized access'],
            image: detailedProfile,
            alt: 'First Impressions'
        },
        {
            id: 2,
            title: 'Log Visitor Vehicles and Maintain Accurate Records for Smooth Entry Flow',
            description: 'Strengthen entry management by logging every vehicle linked to a visitor. Maintain accurate vehicle records to improve traceability, reduce delays, and ensure smoother on-site operations while minimizing manual errors and entry bottlenecks.',
            bulletPoints: ['Record vehicle details like make, model, and license plate', 'Link vehicles to visitor profiles for complete tracking', 'Speed up entry and exit with pre-recorded vehicle data'],
            image: effortlesslyAdd,
            alt: 'Access Control'
        },
        {
            id: 3,
            title: 'Track Visit Activity, Control Access, and Respond Quickly to On-Site Situations',
            description: 'Gain full visibility into every visit while protecting sensitive data and staying prepared for critical situations. Track activity, control access, and respond quickly with real-time insights for better coordination, compliance, and faster on-site decision-making.',
            bulletPoints: ['Track time-in and time-out with guard-level accountability', 'Restrict data access with role-based permissions for full privacy', 'View active visitors and vehicles for faster emergency response'],
            image: comprehensiveOverview,
            alt: 'Audit-Friendly'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Effortlessly Monitor On-Site Visitors With Visitor Manager",
        benefitsData: [{
            id: 1,
            icon: multiLocationMonitoring,
            title: 'Multi-Location Monitoring',
            description: 'Centralize monitoring and accessing visitor and vehicle logs and profiles. Keep track of visitor movements and ensure transparency in post-site visits.'
        },
        {
            id: 2,
            icon: profilesManagement,
            title: 'Visitor Profiles for Management',
            description: 'Effortlessly create and assign schedules according to guard availability. Manage shifts, time off, and attendance with real-time notifications.'
        },
        {
            id: 3,
            icon: workLifeBalance,
            title: 'Work-Life Balance for Guards',
            description: "Empower guards by allowing them to choose and confirm open shifts, ensuring their timely presence at scheduled sites. Guards can also swap shifts."
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'GuardsPro has elevated our day-to-day operations tremendously. The platform’s real-time updates and streamlined workflows allow our team to stay ahead of issues and deliver consistent service to every client.',
        name: 'Sophie T.',
        org: 'Vanguard Protective Agency',
    },
}

export default data