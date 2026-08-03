import ConstructionBanner from "../../../assets/images/Solutions/Construction-Security/Construction-Banner.avif"
import ResidentialManagement from "../../../assets/images/Solutions/Construction-Security/Residential-Management.avif"
import GPSTracking from "../../../assets/images/Solutions/Construction-Security/GPS-Tracking-Image.avif"
import IncedentReport from "../../../assets/images/Solutions/Construction-Security/Incedent-Report.avif"
import DigitlePostOrder from "../../../assets/images/Solutions/Construction-Security/Digitle-Post-Order.avif"
import AnequmeLogo from "../../../assets/images/Air-logo-New-update.svg"
import JamalProfile from "../../../assets/images/Profile-Chris-Glasser.svg"
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const data = {
    showPricing: true, 

    metaTitle: "Construction Security | Security Guard Management Platform | GuardsPro",
    metaDescription: "Monitor guards, equipment, and site access with construction security management software.",
    keywords: [
        "construction security software",
        "construction site security management",
        "security guard management software",
        "guard tour system",
        "security patrol software",
    ],
    abstract: "Security management solution for construction sites.",

    hero: {
        tag: 'Stronger Security for Every Construction Site',
        title: 'Advanced Construction Security Management with GuardsPro',
        description: 'Monitor on-site guard activity in real time, ensure patrol compliance, and address risks before they delay your project. Protect equipment, prevent theft and vandalism, and maintain a safe, compliant site from start to finish.',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'View Platform Overview',
        image: ConstructionBanner,
    },
    trustedBy: {
        heading: 'Trusted by 1500+ Security Providers Worldwide',
        logos: [
            {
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
        image: ResidentialManagement,
        eyebrow: 'Built for Construction Site Security',
        heading: 'Smarter Guard Management for Active Job Sites',
        paragraphs: [
            'Construction sites are high-risk and constantly evolving. Valuable materials, heavy equipment, multiple contractors, and open perimeters create complex security demands. GuardsPro brings structure, visibility, and control to these dynamic environments.',
            'With real-time guard tracking, digital reporting, and proactive oversight, GuardsPro helps prevent losses, reduce liability, and keep projects moving. From perimeter coverage to contractor access control, your team stays ahead of risks and delays.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core Features',
        heading: 'Built for Real Job Site Challenges',
        featuresData: [
            {
                title: 'GPS Tracking',
                eyebrow: 'Live GPS Site Tracking',
                heading: 'Monitor Perimeters and Work Zones in Real Time',
                description: 'Track guard movement across entry gates, storage zones, and perimeters with real-time GPS visibility. Ensure patrols are completed, eliminate blind spots, and maintain consistent coverage across active job sites.',
                image: GPSTracking,
                link: '/guard-tour-system/tracker',
            },
            {
                title: 'Incident Reporting',
                eyebrow: 'Complete post site visibility',
                heading: 'Smart Digital Incident Reports',
                description: 'Accurate documentation protects your business. Replace paper logs with structured, time-stamped digital reports capturing theft, vandalism, safety violations, equipment damage, and after-hours activity. Centralized reports with photo evidence improve transparency and reduce liability.',
                image: IncedentReport,
                link: '/guard-tour-system/reporting',
            },
            {
                title: 'Digital Post Site',
                eyebrow: 'Digital Post Site',
                heading: 'Turn Every Post Site into a Digital Workspace',
                description: 'Create digital post sites with detailed post orders, site-specific tasks, checkpoints, and operating procedures. Update instructions instantly so every guard receives the latest information on their device, ensuring consistent execution at every location.',
                image: DigitlePostOrder,
                link: '/guard-tour-system/overview',
            },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: AnequmeLogo,
            text: 'GuardsPro has transformed how we manage security across multiple construction projects. Real-time tracking and reporting have reduced incidents and improved on-site accountability.',
            personImage: JamalProfile,
            name: 'Chris Glasser',
            // position: 'Project Director',
            org: 'Campbell Security And Services',

        },
        growth: {
            eyebrow: 'Avoid Setbacks on Site',
            heading: 'Keep Projects Secure and On Schedule',
            description: 'Prevent delays, reduce losses, and maintain control across your job site. GuardsPro helps keep projects running smoothly with consistent oversight and reliable on-site accountability.',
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