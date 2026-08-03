import BannerBg from '@/assets/images/gwpHeroBg.png'
import bannerImg from '@/assets/images/Solutions/Residential-Security/Residential-01-update.avif'
import ensuringPeace from '@/assets/images/Solutions/Residential-Security/Residential-02-update.avif'
import timeClock from '@/assets/images/Solutions/Residential-Security/Residential-03.avif'
import visiblePatrol from '@/assets/images/Solutions/Residential-Security/Residential-04.avif'
import visitorManager from '@/assets/images/Solutions/Residential-Security/Residential-05.avif'
import anequim from '@/assets/images/Sentturian-logo-update.svg'
import person from '@/assets/images/Profile-James-Hall.svg'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const data = {

    metaTitle: "Residential Communities | Security Guard Management Platform | GuardsPro",
    metaDescription: "Improve safety in residential communities with guard tracking, visitor management, and patrol monitoring.",
    keywords: [
        "residential communities",
        "guardspro",
        "security guard management platform",
        "visitor management",
        "guardspro guard app",
    ],
    abstract: "Security solutions for residential communities.",

    hero: {
        tag: 'Building Trust Within Communities',
        title: 'Reliable Security Management for Residential Communities',
        description: 'Keep residential communities safe and organized with real-time monitoring, access control, and reporting for improved safety and smooth operations.',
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
        image: ensuringPeace,
        eyebrow: 'Security That Supports Everyday Living',
        heading: 'Creating Safer, Well-Managed Residential Communities',
        paragraphs: [
            "Residential communities require a balance between safety and convenience. Managing visitors, staff, deliveries, and daily movement demands clear coordination and reliable monitoring without disrupting residents.",
            'GuardsPro centralizes patrol tracking, visitor access, incident reporting, and workforce coordination into one system—helping maintain order while ensuring a smooth experience for residents and property managers.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core Features',
        heading: 'Connected Security for Safer Community Living',
        featuresData: [{
            title: 'Time Clock',
            eyebrow: 'Reliable Staffing Through Real-Time Tracking',
            heading: 'Automated Attendance and Workforce Accountability',
            description: [
                "Ensure consistent guard presence across residential communities with automated attendance tracking and mobile clock-ins. Real-time timesheets improve payroll accuracy and guarantee reliable coverage across all shifts.",
            ],
            image: timeClock,
            link: '/guard-tour-system/timeclock',
        },
        {
            title: 'Vehicle Patrol',
            eyebrow: 'Wider Reach With Guided Patrols',
            heading: 'Expanded Patrol Coverage for Faster Response',
            description: "Strengthen security across gated communities and shared spaces with GPS-guided vehicle patrols. Coverage of multiple zones and instant incident reporting helps address issues quickly and maintain resident safety.",
            image: visiblePatrol,
            link: '/guard-tour-system/vehicle',
        },
        {
            title: 'Visitor Manager',
            eyebrow: 'Controlled Entry With Traceability',
            heading: 'Structured Visitor and Access Control',
            description: 'Maintain secure entry into residential communities by tracking all visitors and vehicles in real time. Ensure only authorized access while keeping accurate records of every entry and exit across the premises.',
            image: visitorManager,
            link: '/guard-tour-system/visitor',
        },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: anequim,
            text: 'Because of our guards’ ignorance, a few trespassing incidents led to eventual theft in our neighborhood. That’s when we collectively decided to switch our security providers. The new team introduced us to GuardsPro, and hands down, it has been the best decision we ever made. It has completely transformed the way security operations are managed in our society.',
            personImage: person,
            name: 'James Hall',
            org: 'Senturian One LLD.co',
        },
        growth: {
            eyebrow: 'Ensuring Trust And Peace of Mind',
            heading: 'Support a Safer Living Experience For Residents',
            description: 'Strong residential security goes beyond protection—it creates a safe, well-managed, and predictable living environment. GuardsPro helps maintain order, improve response coordination, and ensure a secure community experience for residents and staff alike.',
            ctaText: 'Book a Free Demo',
        },
    },
    pricing: {
        eyebrow: 'Explore Our Recommended Plans',
        heading: 'Choose The Plan That Best\n Aligns With Your Needs',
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