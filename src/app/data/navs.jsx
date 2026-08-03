import bodIcon from '../../assets/images/Mega-Menu-Back-office-Dashboard.svg'
import gwpIcon from '../../assets/images/Mega-Menu-Guard-web-portal.svg'
import cwpIcon from '../../assets/images/Mega-Menu-Client-web-portal.svg'
import gmaIcon from '../../assets/images/Mega-Menu-Admin-Mobile.svg'
import cmaIcon from '../../assets/images/Mega-Menu-Client-mobile-app.svg'
import gmappIcon from '../../assets/images/Mega-Menu-Guard-mobile-app.svg'
import sfIcon from '../../assets/images/sfIcon.svg'
import gooIcon from '../../assets/images/gooIcon.svg'
import cosIcon from '../../assets/images/cosIcon.svg'
import rcsIcon from '../../assets/images/rcsIcon.svg'
import casIcon from '../../assets/images/casIcon.svg'
import cssIcon from '../../assets/images/cssIcon.svg'
import faqIcon from '../../assets/images/faqIcon.svg'
import demoIcon from '../../assets/images/demoIcon.svg'
import productIcon from '../../assets/images/productIcon.svg'
import sssIcon from '../../assets/images/sssIcon.svg'
import contactIcon from '../../assets/images/contactIcon.svg'
import innIcon from '../../assets/images/innIcon.svg'
import blogIcon from '../../assets/images/blogIcon.svg'
import aboutIcon from '../../assets/images/aboutIcon.svg'
import hcsIcon from '../../assets/images/hcsIcon.svg'
import demomenuIcon from '../../assets/images/Demo-Icon.svg'
import reportingIcon from '../../assets/images/Mega-Menu-Report-icon.svg'
import Analytics from '../../assets/images/Mega-Menu-Analytics-Icon.svg'
import Messanger from '../../assets/images/Mega-Menu-Message-Icon.svg'
import Dispacther from '../../assets/images/Mega-Menu-Dispatch-Icon.svg'
import invoicer from '../../assets/images/Mega-Menu-Invoicer-Icon.svg'
import GPSTracking from '../../assets/images/Mega-Menu-GPS-Tracker-Icon.svg'
import docsign from '../../assets/images/Mega-Menu-Doc-Icon.svg'
import ParkingManager from '../../assets/images/Mega-Menu-Parking-Manager-Icon.svg'
import Payroll from '../../assets/images/Mega-Menu-Payroll-Icon.svg'
import AssetManagement from '../../assets/images/Asset-Management-Icon-Updated.svg'
import Branchmanager from '../../assets/images/Branch-Manager-Icon-Updated.svg'
import Timeclock from '../../assets/images/Mega-Menu-time-schedule-Icon.svg'
import scheduler from '../../assets/images/Mega-Menu-Shedule-Icon.svg'
import VehiclePetrol from '../../assets/images/Mega-Menu-Vehicle-Petrol-Icon.svg'
import VisitorManager from '../../assets/images/Mega-Menu-Visitor-Manager-Icon.svg'

import vector1 from '../../assets/images/menuVector1.avif'
import vector2 from '../../assets/images/menuVector2.avif'
import vector3 from '../../assets/images/menuVector3.avif'



export const navs = [{
    name: "Platform",
    menuName: "Modules",
    products: [{
            name: "Operations Dashboard",
            slug: "Manage operations, teams and sites from one platfrom",
            icon: bodIcon,
            path: "/guard-tour-system/overview",
        },
        {
            name: "Admin Mobile App",
            slug: "Run operations and approve actions on the go",
            icon: gmaIcon,
            path: "/admin-mobile",
        },
        {
            name: "Client Web Portal",
            slug: "Clients real-time visibility into operations",
            icon: cwpIcon,
            path: "/client-portal",
        },
        {
            name: "Client Mobile App",
            slug: "Clients can track updates and services anytime",
            icon: cmaIcon,
            path: "/client-app",
        },
        {
            name: "Guard Web Portal",
            slug: "Control tasks, reports, and site activity centrally",
            icon: gwpIcon,
            path: "/guard-web-portal",
        },
        {
            name: "Guard Mobile App",
            slug: "Enable guards to report, patrol, and stay connected.",
            icon: gmappIcon,
            path: "/guard-tour-mobile-app",
        },
    ],

    subnavs: [
        {
            name: "Reporting",
            slug: "Automated daily and incident reports generation",
            icon: reportingIcon,
            path: '/guard-tour-system/reporting',
        },
        {
            name: "GPS Tracking",
            slug: "Live guard location and movement tracking",
            icon: GPSTracking,
            path: '/guard-tour-system/tracker',
        },
        {
            name: "Time Clock",
            slug: "Accurate employee attendance tracking",
            icon: Timeclock,
            path: '/guard-tour-system/timeclock',
        },
        {
            name: "Analytics",
            slug: "Actionable insights from your operational data",
            icon: Analytics,
            path: '/guard-tour-system/analytics',
        },
        {
            name: "DocuSign",
            slug: "Fast, secure digital document signatures",
            icon: docsign,
            path: "/guard-tour-system/docSign",
        },
        {
            name: "Scheduler",
            slug: "Smart shift planning and workforce allocation",
            icon: scheduler,
            path: '/guard-tour-system/scheduler',
        },
        {
            name: "Messenger",
            slug: "Secure internal team communication platform",
            icon: Messanger,
            path: '/guard-tour-system/messenger',
        },
        {
            name: "Parking Manager",
            slug: "Manage parking access and compliance",
            icon: ParkingManager,
            path: '/guard-tour-system/parking',
        },
        {
            name: "Vehicle Patrol",
            slug: "Track patrol routes and activity coverage",
            icon: VehiclePetrol,
            path: '/guard-tour-system/vehicle',
        },
        {
            name: "Dispatcher",
            slug: "Real-time incident dispatch and guard coordination",
            icon: Dispacther,
            path: '/guard-tour-system/dispatcher',
        },
        {
            name: "Payroll",
            slug: "Automated payroll and salary processing",
            icon: Payroll,
            path: '/guard-tour-system/payroll',
        },
        {
            name: "Visitor Manager",
            slug: "Track and manage all visitor entries",
            icon: VisitorManager,
            path: '/guard-tour-system/visitor',
        },
        {
            name: "Invoicer",
            slug: "Simple billing and invoice management",
            icon: invoicer,
            path: '/guard-tour-system/invoicer',
        },
        {
            name: "Asset Management",
            slug: "Track assets and their usage in real time",
            icon: AssetManagement,
            path: "/guard-tour-system/asset-management",
        },
        {
            name: "Branch Manager",
            slug: "Easily organize and manage every branch",
            icon: Branchmanager,
            path: "/guard-tour-system/branch-manager",
        },
    ],

    vectorBox: {
        title: "Free interactive demo",
        vector: vector1,
        action: "Book a Demo",
        path: "/demo-request",
    },
},

{
    name: "solutions",
    menuName: "Industries",
    subnavs: [{
        name: "Security Firms",
        slug: "Manage guards and multi-site operations",
        icon: sfIcon,
        path: "/security-firms",
    },
    {
        name: "Government Offices",
        slug: "Ensure compliance and operational accountability",
        icon: gooIcon,
        path: "/government-offices",
    },
    {
        name: "Corporate Security",
        slug: "Control multi-site security operations",
        icon: cosIcon,
        path: "/corporate-security",
    },
    {
        name: "Residential Communities Security",
        slug: "Manage visitor access and community safety",
        icon: rcsIcon,
        path: "/residential-communities-security",
    },
    {
        name: "Healthcare Facility",
        slug: "Enable rapid response in critical environments",
        icon: hcsIcon,
        path: "/healthcare-facilities",
    },
    {
        name: "Campus Security",
        slug: "Monitor activity and respond across campus",
        icon: casIcon,
        path: "/campus-security",
    },
    ],
    vectorBox: {
        title: "Benefits",
        vector: vector2,
        action: 'View all benefits',
        path: "/guard-tour-system-benefits",
    }
},
{
    name: "Resources",
    menuName: "Resources",
    subnavs: [{
        name: "Case Studies",
        slug: "Real customer success stories",
        icon: cssIcon,
        path: "/case-studies",
    },
    {
        name: "FAQ",
        slug: "Quick answers to common questions",
        icon: faqIcon,
        path: "/faq",
    },
    {
        name: "Request Demo",
        slug: "Book a personalized product demo.",
        icon: demoIcon,
        path: "/demo-request",
    },
    {
        name: "Product Info",
        slug: "Explore features and capabilities",
        icon: productIcon,
        path: "/product-info",
    },
    {
        name: "Customer Success",
        slug: "Proven results from real users",
        icon: sssIcon,
        path: "/customer-success",
    },
    {
        name: "Contact Us",
        slug: "Get in touch with our team",
        icon: contactIcon,
        path: "/contact",
    },
    {
        name: "Innovation",
        slug: "Explore product vision and innovation",
        icon: innIcon,
        path: "/innovation",
    },
    {
        name: "Blog",
        slug: "Insights, tips, and industry trends",
        icon: blogIcon,
        path: "https://blog.guardspro.com/",
    },
    {
        name: "About",
        slug: "Learn more about GuardsPro",
        icon: aboutIcon,
        path: "/about",
    },
    ],
    vectorBox: {
        title: "Learn More",
        vector: vector3,
        action: 'Support Center',
        path: "https://support.guardspro.com/",
    }
},
{
    name: "Pricing",
    path: "/pricing",
    subnavs: [],
},
{
    name: "Case Studies",
    path: "/case-studies",
    subnavs: [],
},

];

export const backOfficeSublinks = (navs.find(n => n.name === 'Platform')?.subnavs || [])
    .find(s => s.name === 'Operations Dashboard')?.sublinks || [];