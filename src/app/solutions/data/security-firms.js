import BannerBg from '@/assets/images/gwpHeroBg.png'
import securityfirmsBanner from '@/assets/images/Solutions/Security-Firm/security-firms-01-update.avif'
import bringEfficiency from '@/assets/images/Solutions/Security-Firm/security-firms-02-update.avif'
import Invoicer from '@/assets/images/Solutions/Security-Firm/security-firms-03.avif'
import Payroll from '@/assets/images/Solutions/Security-Firm/security-firms-04.avif'
import Scheduler from '@/assets/images/Solutions/Security-Firm/security-firms-05.avif'
import anequim from '@/assets/images/Mil-logo-update.svg'
import person from '@/assets/images/Profile-Jerry-Helfer.svg'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const data = {

    metaTitle: "Security Firms | Security Guard Management Platform | GuardsPro",
    metaDescription: "Powerful security management software built specifically for security service providers.",
    keywords: [
        "guardspro",
        "security guard management platform",
        "guard mobile app",
        "back-office dashboard",
    ],
    abstract: "Software solutions for private security firms.",

    hero: {
        tag: 'Built for Scalable Security Operations',
        title: 'A Complete Workforce Management System For Security Firms',
        description: 'Manage guards, scheduling, payroll, billing, and reporting in one platform. Gain real-time visibility across every client site, improve accountability, and deliver consistent service as you scale.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'View Platform Overview',
        image: securityfirmsBanner,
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
        image: bringEfficiency,
        eyebrow: 'Built for Modern Security Firms',
        heading: 'Control Security Operations \n Across Every Post Site',
        paragraphs: [
            'Running a security firm means managing field teams, client expectations, and finances at once. Without a centralized system, visibility drops and inefficiencies grow.',
            'GuardsPro connects your entire operation—from GPS tracking and mobile reporting to scheduling, payroll, and invoicing—into one system.\n Result: better oversight, faster coordination, and scalable growth without complexity.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core Features',
        heading: 'Purpose-Built Tools for Security Firms',
        featuresData: [{
            title: 'Invoicer',
            eyebrow: 'Smarter Financial Management',
            heading: 'Automated Invoicing That Keeps Cash Flow Predictable',
            description: "Streamline billing with accurate, automated invoicing. Generate invoices directly from approved timesheets, send them instantly, and track payments in real time. Reduce manual errors, eliminate repetitive back-office tasks, and maintain complete financial visibility as you scale.",
            image: Invoicer,
            link: '/guard-tour-system/invoicer',
        },
        {
            title: 'Payroll',
            eyebrow: 'Maintain Accurate Payroll Records',
            heading: 'Payroll Management for Easy and Timely Payments',
            description: "Reliable payroll builds trust with your workforce. Automate wage calculations with support for hourly rates, overtime rules, and multiple pay structures. Reduce errors, save administrative time, and ensure guards are paid accurately and on schedule.",
            image: Payroll,
            link: '/guard-tour-system/payroll',
        },
        {
            title: 'Scheduling',
            eyebrow: 'Team Scheduling Optimization',
            heading: 'Smart Scheduling for Efficient Workforce Coordination',
            description: 'Efficient scheduling prevents costly staffing gaps. Plan shifts weeks in advance, reuse templates, manage availability, and handle time-off or swap requests with ease. Keep every client site properly staffed while avoiding overbooking or missed coverage.',
            image: Scheduler,
            link: '/guard-tour-system/scheduler',
        },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: anequim,
            text: "GuardsPro has become an indispensable asset for our business’s security. Its intuitive platform not only saves us considerable amount of time and hassle and provides real-time insights into on-site activities and incidents which brings effectiveness into security operations and also enables us to minimize and control potential threats to a great extent. GuardsPro fits perfectly with our business standards!",
            personImage: person,
            name: 'Jerry Helfer',
            org: 'MIL-Spec Safety & Security',
        },
        growth: {
            eyebrow: 'Become a Leading Security Provider',
            heading: 'Deliver Security Service Clients Can Rely On',
            description: 'Exceptional security requires more than presence—it demands accuracy, communication, and control. GuardsPro equips your teams with the tools to improve performance, ensure compliance, and maintain strong on-site coverage.',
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