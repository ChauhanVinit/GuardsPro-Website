import BannerBg from '@/assets/images/gwpHeroBg.png'
import bannerImg from '@/assets/images/Solutions/Government-Office/Government-Office-01-update.avif'
import bolsteringSecurity from '@/assets/images/Solutions/Government-Office/Government-Office-02-update.avif'
import parkingManager from '@/assets/images/Solutions/Government-Office/Government-Office-03.avif'
import siteTours from '@/assets/images/Solutions/Government-Office/Government-Office-04.avif'
import visitorManager from '@/assets/images/Solutions/Government-Office/Government-Office-05.avif'
import anequim from '@/assets/images/Snowbird-logo-new.svg'
import person from '@/assets/images/profile-Daniel-Hamilton.svg'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const data = {

    metaTitle: "Government Offices | Security Guard Management Platform | GuardsPro",
    metaDescription: "Manage guards, visitors, and security operations for government facilities.",
    keywords: [
        "Guard Portal",
        "guard tour system",
        "security patrol app",
        "security reporting software",
        "guard management software",
    ],
    abstract: "Security platform for government institutions.",

    hero: {
        tag: 'Accountability at Every Level',
        title: 'Security Management Software for Government Facilities',
        description: 'Establish complete control over security across government facilities. Track security personnel, monitor site access, and document every action—ensuring compliance, reducing risk, and maintaining public trust with GuardsPro.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'View Platform Overview',
        image: bannerImg,
        bannerBg: BannerBg,
    },
    trustedBy: {
        heading: 'Trusted by 1500+ Security Providers Worldwide',
        logos: [{
            src: RockymountailLogo,
            alt: 'Rocky Mountain Security'
        },
        {
            src: GuardexLogo,
            alt: 'Guardex Security Services'
        },
        {
            src: MilLogo,
            alt: 'MIL Security'
        },
        {
            src: SnowbirdLogo,
            alt: 'Snowbird Security'
        },
        {
            src: SentturianLogo,
            alt: 'Sentturian Security'
        },
        {
            src: SouthNorthLogo,
            alt: 'South North Limited'
        },
        {
            src: AoeLogo,
            alt: 'AOE Security'
        },
        {
            src: AirLogo,
            alt: 'Air Security'
        },
        ],
    },
    approach: {
        image: bolsteringSecurity,
        eyebrow: 'Enforce Control, Maintain Accountability',
        heading: 'Advanced Protection For High-Security Government Facilities',
        paragraphs: [
            'Government environments demand more than routine monitoring—they require traceability, consistency, and control. From administrative offices to restricted zones, every movement must be accounted for and every action verifiable.',
            'GuardsPro brings structure to your operations with centralized tracking, standardized reporting, and clear oversight—ensuring security processes are followed, documented, and easy to review at any time.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core Features',
        heading: 'Creating Safer, More Controlled Government Spaces',
        featuresData: [{
            title: 'Parking Manager',
            eyebrow: 'Structured Parking Coordination',
            heading: 'Maintain Order Across Government Facilities',
            description: "High visitor volume can lead to congestion and confusion. Centralize parking access, allocate spaces efficiently, and track occupancy in real time—ensuring organized movement and preventing disputes across government premises.",
            image: parkingManager,
            link: '/guard-tour-system/parking',
        },
        {
            title: 'Vehicle Patrol',
            eyebrow: 'Multi-Site Security',
            heading: 'Protect Public Facilities with Smarter Vehicle Patrols',
            description: 'Plan optimized patrol routes, monitor vehicles in real time, and verify every checkpoint. Ensure consistent coverage across government buildings while improving oversight and incident response.',
            image: siteTours,
            link: '/guard-tour-system/vehicle',
        },
        {
            title: 'Visitor Manager',
            eyebrow: 'Centralized Visitor Tracking System',
            heading: 'Strengthen Control Over Facility Access Points',
            description: 'Manage entry across government facilities with a centralized visitor system. Track all arrivals and departures in real time, maintain accurate access records, and reduce unauthorized entry while keeping operations organized.',
            image: visitorManager,
            link: '/guard-tour-system/visitor',
        },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: anequim,
            text: 'GuardsPro has truly transformed the security of our government office. Their flawless monitoring system guarantees round-the-clock surveillance, and their responsiveness and lightning-fast incident tracking have empowered our guards to protect the premises more effectively than ever before. Our security measures have elevated to the next level.',
            personImage: person,
            name: 'Daniel Hamilton',
            org: 'Snowbird Security LLC.',
        },
        growth: {
            eyebrow: 'Security That Reinforces Public Trust',
            heading: 'Enabling Secure Public Operations Across Government Offices',
            description: "Government offices represent core pillars of public service and national responsibility. GuardsPro is committed to supporting these environments with a reliable guard management system that strengthens protection, ensures operational continuity, and upholds proper conduct at all times.",
            ctaText: 'Book a Free Demo',
        },
    },
    pricing: {
        eyebrow: 'Explore Our Recommended Plans',
        heading: 'Choose The Plan That Best Aligns With Your Needs',
        description: 'In a world where it is almost impossible to find exactly what you’re looking for, GuardsPro offers you various options that best suit your organization’s security needs.',
        ctaText: 'View All Plans',
        card: {
            title: 'Essential',
            subtitle: 'Simple & Affordable',
            price: '$5',
            priceNote: '/ monthly',
            priceSub: 'per user',
            // creditText: '550 credits up to 3 users',
            upgradeText: 'Upgrade Now',
        },
    },
}

export default data