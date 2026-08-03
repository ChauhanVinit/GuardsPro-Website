import BannerBg from '@/assets/images/gwpHeroBg.png'
import bannerImg from '@/assets/images/Solutions/Campus-Security/Campus-security-01-update.avif'
import learningEnvironment from '@/assets/images/Solutions/Campus-Security/Boost-Campus-Security-update.avif'
import coreFeatures from '@/assets/images/Solutions/Campus-Security/Campus-security-03.avif'
import siteTours from '@/assets/images/Solutions/Campus-Security/Features-Site-Tour.avif'
import GPSTracker from '@/assets/images/Solutions/Campus-Security/Campus-security-05.avif'
import anequim from '@/assets/images/South-logo-new-update.svg'
import person from '@/assets/images/Profile-Kathy-Pacheco.svg'
import AirLogo from '@/assets/images/Air.png'
import AoeLogo from '@/assets/images/Aoe.png'
import SouthNorthLogo from '@/assets/images/South-North-Limited.png'
import SentturianLogo from '@/assets/images/Sentturian.png'
import SnowbirdLogo from '@/assets/images/Snowbird.png'
import MilLogo from '@/assets/images/Mil.png'
import GuardexLogo from '@/assets/images/Guard-ex.png'
import RockymountailLogo from '@/assets/images/Rocky-mountail.png'

const data = {

    metaTitle: "Campus Security | Security Guard Management Platform | GuardsPro",
    metaDescription: "Protect students and staff with advanced campus security management tools.",
    keywords: [
        "campus security",
        "guardspro",
        "security guard management platform",
        "guard tour system",
        "guardspr",
    ],
    abstract: "Security platform for educational campuses.",

    hero: {
        tag: 'Modern Campus Security Management',
        title: 'Safer Campuses Through Smarter Security Systems',
        description: 'Enable real-time visibility across campus grounds, respond quickly to incidents, and ensure a well-monitored environment where students, staff, and visitors move safely. GuardsPro helps campus security teams prevent disruptions and maintain a secure educational setting.',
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
        image: learningEnvironment,
        eyebrow: 'End-to-End Campus Protection',
        heading: 'Secure Dynamic Educational Environments With GuardsPro',
        paragraphs: [
            'Campuses are high-activity environments with constant movement across classrooms, dormitories, libraries, sports areas, and common spaces. Managing safety requires coordination, visibility, and the ability to respond quickly across multiple zones.',
            'GuardsPro unifies patrol tracking, incident reporting, dispatch communication, guard activity monitoring, and visitor control into one platform—helping security teams maintain order and respond proactively to emerging situations.',
        ],
    },
    coreFeatures: {
        eyebrow: 'Core Features',
        heading: 'Integrated Campus Security Command Center',
        featuresData: [{
            title: 'Dispatcher',
            eyebrow: 'Instant Incident Coordination',
            heading: 'Faster Emergency Response Across Campus',
            description: 'Ensure rapid and well-coordinated responses during emergencies. GuardsPro’s dispatcher enables real-time communication, live status tracking, and seamless coordination across security teams spread throughout campus buildings and outdoor zones.',
            image: coreFeatures,
            link: '/guard-tour-system/dispatcher',
        },
        {
            title: 'Parking Manager',
            eyebrow: 'Smart Parking Management',
            heading: 'Keep Campus Traffic Organized and Secure',
            description: 'Reduce congestion and improve vehicle movement with centralized parking management. Monitor parking availability in real time, assign spaces efficiently, and help maintain a safe and organized campus.',
            image: siteTours,
            link: '/guard-tour-system/parking',
        },
        {
            title: 'Visitor Manager',
            eyebrow: 'Controlled Visitor Movement',
            heading: 'Controlled Visitor Access for Educational Institutions',
            description: 'Replace manual logs with a secure, digital visitor database. Instantly register guests and vehicles, verify authorized access, and maintain accurate entry records to strengthen campus safety and improve emergency readiness.',
            image: GPSTracker,
            link: '/guard-tour-system/visitor',
        },
        ],
    },
    testimonialAndGrowth: {
        testimonial: {
            logo: anequim,
            text: 'GuardsPro has become an indispensable asset for our business’s security. Its intuitive platform not only saves us considerable amount of time and hassle and provides real-time insights into on-site activities and incidents which brings effectiveness into security operations and also enables us to minimize and control potential threats to a great extent. GuardsPro fits perfectly with our business standards!',
            personImage: person,
            name: 'Kathy Pacheco',
            org: 'South East Security And Safety Limited',
        },
        growth: {
            eyebrow: 'Protection Across Students, Staff, and Facilities',
            heading: 'Securing Campuses for Safer Learning Environments',
            description: 'Security in educational institutions goes beyond monitoring—it ensures a safe, structured campus where learning can continue without disruption. GuardsPro helps teams stay prepared, and maintain consistent campus-wide safety.',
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