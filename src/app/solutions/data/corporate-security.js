import BannerBg from '@/assets/images/gwpHeroBg.png'
import corporateSecurityImg from '@/assets/images/Solutions/Corporate-Security/Corporate-Security-01.avif'
import CorporateApproachImg from '@/assets/images/Solutions/Corporate-Security/Corporate-Security-02.avif'
import strategiesWithanalytics from '@/assets/images/Solutions/Corporate-Security/Analytic-Banner-updated-image.avif'
import reporting from '@/assets/images/Solutions/Corporate-Security/bring-transparency.avif'
import trackguards from '@/assets/images/Solutions/Corporate-Security/track-guards.avif'
import anequim from '@/assets/images/Rocky-mountail-logo.svg'
import person from '@/assets/images/Eddie-Lake.png'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const data = {

    metaTitle: "Corporate Security | Security Guard Management Platform | GuardsPro",
    metaDescription: "Manage corporate security teams, access control, and operations with enterprise security software.",
    keywords: [
        "corporate security",
        "GuardsPro",
        "security guard management platform",
    ],
    abstract: "Security management platform for corporate organizations.",

    hero: {
        tag: 'Built for Scalable Growth',
        title: 'Security Software for Corporate & Multi-Site Operations',
        description: 'Manage guards, scheduling, payroll, billing, and reporting in one unified platform. Gain real-time visibility across every client site, enforce accountability, and scale operations with clarity and control.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'View Platform Overview',
        image: corporateSecurityImg,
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
        image: CorporateApproachImg,
        eyebrow: 'Enterprise-Focused Security Approach',
        heading: 'Modern Security Management for Corporate Environments',
        paragraphs: [
            'GuardsPro is built for the demands of corporate security, combining workforce management with real-time site visibility. Manage multiple locations, teams, and operations from a single platform while maintaining consistent standards across every site.',
            'Detect risks, implement preventive measures, and optimize resources with precision—ensuring uninterrupted business operations and complete operational control.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core features',
        heading: 'Powering Corporate Security Excellence',
        featuresData: [{
            title: 'Analytics',
            eyebrow: 'Enhance security strategies with analytics',
            heading: 'Turn Security Data Into\n Actionable Intelligence',
            description: 'Turn operational data into strategic insight. Analyze incidents, trends, and site vulnerabilities to identify patterns before they become problems. With actionable intelligence, corporate teams can allocate resources effectively and strengthen preventive security measures.',
            image: strategiesWithanalytics,
            link: '/guard-tour-system/analytics',
        },
        {
            title: 'Reporting',
            eyebrow: 'Bring transparency to security operations',
            heading: 'Strengthen Decisions With Clear,\n Unified Reporting',
            description: 'Clear reporting strengthens decision-making. Capture detailed on-site activity, incident timelines, guard performance, and compliance metrics in one structured system. Improve stakeholder communication and maintain complete transparency across all facilities.',
            image: reporting,
            link: '/guard-tour-system/reporting',
        },
        {
            title: 'GPS Tracker',
            eyebrow: 'Track your guards whereabouts seamlessly',
            heading: 'Maintain Total Visibility Across\n Your Security Workforce',
            description: 'Total workforce visibility improves accountability. Monitor guard movements across office campuses, verify patrol completion, and ensure rapid response to incidents. Eliminate blind spots while maintaining continuous, reliable coverage.',
            image: trackguards,
            link: '/guard-tour-system/tracker',
        },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: anequim,
            text: '““GuardsPro has become an indispensable asset for our business… real-time insights, efficient operations, and better threat control. It aligns perfectly with our corporate standards.””',
            personImage: person,
            name: 'Eddie Lake',
            org: 'Rocky Mountain Security Service',
        },
        growth: {
            eyebrow: 'Keeping Your Business Secure',
            heading: 'Protection That Supports\n Business Continuity',
            description: 'Beyond guard tracking, GuardsPro supports business continuity—helping you improve efficiency, reduce risk, and keep operations secure and stable.',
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