import BannerBg from '@/assets/images/gwpHeroBg.png'
import bannerImg from '@/assets/images/Solutions/Healthcare-Security/Healthcare-01-update.avif'
import securitySolutions from '@/assets/images/Solutions/Healthcare-Security/Healthcare-02-update.avif'
import dispatcher from '@/assets/images/Solutions/Healthcare-Security/Healthcare-03.avif'
import siteTours from '@/assets/images/Solutions/Healthcare-Security/Healthcare-04-updated.avif'
import anequim from '@/assets/images/Guard-ex-logo-update.svg'
import person from '@/assets/images/Profile-Frances-Swann.svg'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

import Scheduler from '@/assets/images/Solutions/Healthcare-Security/security-firms-05.avif'

const data = {

    metaTitle: "Healthcare Security | Security Guard Management Platform | GuardsPro",
    metaDescription: "Improve hospital and healthcare facility security with real-time monitoring and guard management.",
    keywords: [
        "healthcare facilities",
        "GuardsPro",
        "security guard management platform",
    ],
    abstract: "Security solutions for healthcare environments.",

    hero: {
        tag: 'Faster Response, Greater Control',
        title: 'Healthcare Security Management Solutions By GuardsPro',
        description: 'Monitor guard activity live, respond instantly to incidents, and maintain a secure environment for patients, staff, and visitors. GuardsPro helps healthcare facilities reduce risk, improve coordination, and ensure uninterrupted operations.',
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
        image: securitySolutions,
        eyebrow: 'Complete Facility-Wide Visibility',
        heading: 'Built for Critical Healthcare Environments',
        paragraphs: [
            'Hospitals and medical centers operate in fast-paced, high-stakes environments where safety cannot be compromised. With constant movement across emergency rooms, wards, entrances, and restricted areas, security teams require precision, communication, and accountability at all times.',
            'GuardsPro unifies patrol monitoring, dispatch coordination, reporting, and workforce scheduling into a single system. This centralized approach ensures rapid response, structured oversight, and consistent protection throughout healthcare facilities.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core Features',
        heading: 'Optimized for Healthcare Security Operations',
        featuresData: [{
            title: 'Dispatcher',
            eyebrow: 'Real-Time Dispatch Coordination',
            heading: 'Faster Emergency Response in Critical Environments',
            description: "In healthcare settings, every second matters. GuardsPro streamlines incident response with instant communication, live status updates, and coordinated dispatch—ensuring security teams can act quickly and effectively during emergencies.",
            image: dispatcher,
            link: '/guard-tour-system/dispatcher',
        },
        {
            title: 'Visitor Manager',
            eyebrow: 'Smart Visitor Management',
            heading: 'Improve Access Control Across Healthcare Facilities',
            description: 'Manage patients, visitors, contractors, and vendors from a single platform. Monitor facility access in real time, maintain detailed visitor logs, and strengthen security while supporting smooth daily operations.',
            image: siteTours,
            link: '/guard-tour-system/visitor',
        },
        {
            title: 'Scheduler',
            eyebrow: 'Smart Shift Planning',
            heading: 'Ensure Consistent Coverage Across All Areas',
            description: 'Unclear schedules can lead to understaffing or coverage gaps in high-risk environments. GuardsPro simplifies workforce planning with advance scheduling, availability tracking, and seamless shift management—ensuring every area is properly staffed at all times.',
            image: Scheduler,
            link: '/guard-tour-system/scheduler',
        },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: anequim,
            text: '“The accountability of our guards doubles in hospitals. GuardsPro has strengthened our security measures and brought greater peace of mind.”',
            personImage: person,
            name: 'Frances Swann',
            org: 'Guard Ex Security Service',
        },
        growth: {
            eyebrow: 'Protect What Matters Most',
            heading: 'Security That Supports Patient Care',
            description: 'In healthcare environments, security directly impacts safety and continuity. GuardsPro helps you stay ahead of risks, and maintain a secure, stable environment—so medical teams can focus on delivering critical care without disruption.',
            ctaText: 'Book a Free Demo',
        },
    },
    pricing: {
        eyebrow: 'Explore Our Recommended Plans',
        heading: 'Choose The Plan That Best \n Aligns With Your Needs',
        description: 'In a world where it is almost impossible to find exactly what you’re looking for, GuardsPro offers you various options that best suit your organization’s security needs.',
        ctaText: 'View All Plans',
        card: {
            title: 'Essential',
            subtitle: 'Simple & Affordable',
            price: '$5',
            priceNote: '/ monthly',
            priceSub: 'Per user',
            // creditText: '550 credits up to 3 users',
            upgradeText: 'Upgrade Now',
        },
    },
}

export default data