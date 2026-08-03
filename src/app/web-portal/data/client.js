import effortlesslyShare from '@/assets/images/Effortlessly Share Report.svg'
import multipleUser from '@/assets/images/Multiple User Access.svg'
import accessedByClients from '@/assets/images/Accessed By Clients.svg'
import gwpImgA from '@/assets/images/GWP-01.png'
import gwpImgB from '@/assets/images/GWP-02.png'
import gwpImgC from '@/assets/images/GWP-03.png'
import schedule from '@/assets/images/Schedule-Icon.svg'
import attendance from '@/assets/images/Attendance-Icon.svg'
import timeClock from '@/assets/images/Time-Clock-Icon.svg'
import siteTour from '@/assets/images/Site-Tour-Report-Icon.svg'
import taskReport from '@/assets/images/Task-Report-Icon.svg'
import hourlyReport from '@/assets/images/Hourly-Report-Icon.svg'
import visitors from '@/assets/images/Visitors-Icon.svg'
import vehicles from '@/assets/images/Vehicles-Icon.svg'
import visit from '@/assets/images/Visit-Icon.svg'
import SchedulerImage from '@/assets/images/Client-Web-Portal/Scheduler-Image.avif'
import BannerBg from '@/assets/images/gwpHeroBg.png'
import BannerMedia from '@/assets/images/Client-Web-Portal/Client-Web-Portal-Banner.avif'
import clientWebportal from '@/assets/images/client-web-portal-vd.png'
import liveTracker from '@/assets/images/Live-Tracker.svg'
import trackingHistory from '@/assets/images/Tracking-History.svg'
import Geofence from '@/assets/images/Geofence.svg'
import Attachments from '@/assets/images/Attachments.svg'
import Acknowledge from '@/assets/images/Acknowledge.svg'
import PostSite from '@/assets/images/Post-Site-02.svg'
import Contacts from '@/assets/images/Contacts.svg'
import ParkingAreas from '@/assets/images/Parking-Areas.svg'
import ReportsImage from '@/assets/images/Client-Web-Portal/Reports-Image-UpdatedNew.avif'
import gpsbannerImage from '@/assets/images/Client-Web-Portal/gps-bannerImage.avif'
import postOrderBanner from '@/assets/images/postOrderBanner.png'
import parkingManagerBanner from '@/assets/images/Client-Web-Portal/parkingManagerBanner.avif'
import visitorManagerBanner from '@/assets/images/Client-Web-Portal/visitorManagerBanner.avif'
import viewingShifts from '@/assets/images/Client-Web-Portal/viewing-shifts.avif'
import reportCreation from '@/assets/images/Client-Web-Portal/report-creation.avif'
import grantAccess from '@/assets/images/Client-Web-Portal/grant-access.avif'
const clientData = {
    slug: 'client-portal',

    metaTitle: "Client Web Portal | Security Guard Management Platform | GuardsPro",
    metaDescription: "Clients can monitor security operations, reports, and guard activity through a secure web portal.",
    keywords: [
        "guard tour client portal",
        "guard tour patrol",
        "security tour system",
        "guard management software",
        "guard management system",
        "security patrol app",
    ],
    abstract: "Web portal for clients to monitor security services.",


    hideVideo: true,
    hero: {
        titleWords: ['Elevate', 'Client', 'Experience', 'with', 'Client', 'Portal'],
        highlightIndices: [''],
        subtitle: "Provide clients real-time access to reports, tracking history, schedules, visitor logs, and post orders — strengthening communication, building trust, enhancing operational visibility, and improving long-term client retention.",
        background: BannerBg,
        backgroundAlt: 'GuardsPro Client Web Portal hero background',
        media: BannerMedia,
        mediaAlt: 'GuardsPro Client Web Portal banner',
        primaryCta: {
            text: "Sign Up For Free",
            href: 'https://cp.guardspro.com/login',
            variant: 'solid'
        },
        secondaryCta: {
            text: 'See interactive demo',
            href: '/demo-request',
            variant: 'outline'
        }
    },
    overviewVideo: {
        imageSrc: clientWebportal
    },
    featureHighlights: {
        items: [{
            id: 1,
            icon: effortlesslyShare,
            title: 'Effortlessly Share Crucial Reports With Your Clients Online'
        },
        {
            id: 2,
            icon: accessedByClients,
            title: 'Streamline The Way Data Is Shared & Accessed By Clients'
        },
        {
            id: 3,
            icon: multipleUser,
            title: 'Empower Clients To Manage Multiple User Access On Their End'
        }
        ]
    },
    guardsDeskAutomation: {
        title: "Automate And Streamline Your Client's Access To Security Data",
        items: [{
            id: 1,
            title: 'Report',
            description: 'Provide clients seamless access to all guard-submitted reports, ensuring complete clarity and accountability.',
            image: ReportsImage,
            subFeatures: [
                {
                    icon: siteTour,
                    subTitle: 'Site Tour Report'
                },
                {
                    icon: taskReport,
                    subTitle: 'Task Report'
                },
                {
                    icon: hourlyReport,
                    subTitle: 'Hourly Report'
                }
            ]
        },
        {
            id: 2,
            title: 'GPS Tracker',
            description: 'Give clients real-time visibility into guard movements, improving operational transparency and trust.',
            image: gpsbannerImage,
            subFeatures: [{
                icon: liveTracker,
                subTitle: 'Live Tracker'
            },
            {
                icon: trackingHistory,
                subTitle: 'Tracking History'
            },
            {
                icon: Geofence,
                subTitle: "Geofence"
            }
            ]
        },
        {
            id: 3,
            title: 'Scheduler',
            description: 'Let clients view guard schedules and verify site coverage without manual communication.',
            image: SchedulerImage,
            subFeatures: [{
                icon: schedule,
                subTitle: 'Schedule'
            },
            {
                icon: attendance,
                subTitle: 'Attendance'
            },
            {
                icon: timeClock,
                subTitle: 'Time Clock'
            }
            ]
        },
        // {
        //     id: 4,
        //     title: 'Post Order',
        //     description: 'Share critical post-site documentation and ensure clients stay updated on guard instructions.',
        //     image: postOrderBanner,
        //     subFeatures: [{
        //         icon: PostSite,
        //         subTitle: 'Post Site'
        //     },
        //     {
        //         icon: Acknowledge,
        //         subTitle: 'Acknowledge'
        //     },
        //     {
        //         icon: Attachments,
        //         subTitle: 'Attachments'
        //     }
        //     ]
        // },
        {
            id: 4,
            title: 'Visitor Manager',
            description: 'Enable clients to track every visitor entering their property with comprehensive logs.',
            image: visitorManagerBanner,
            subFeatures: [{
                icon: visitors,
                subTitle: 'Visitors'
            },
            {
                icon: vehicles,
                subTitle: 'Vehicles'
            },
            {
                icon: visit,
                subTitle: 'Visit'
            }
            ]
        },
        {
            id: 5,
            title: 'Parking Manager',
            description: 'Allow clients to view vehicle assignments, contacts, and parking area records effortlessly.',
            image: parkingManagerBanner,
            subFeatures: [{
                icon: Contacts,
                subTitle: 'Contacts'
            },
            {
                icon: vehicles,
                subTitle: 'Vehicles'
            },
            {
                icon: ParkingAreas,
                subTitle: 'Parking Areas'
            }
            ]
        },
        ]
    },
    mediaContent: {
        items: [{
            id: 1,
            title: 'Keep Your Clients In The Loop About Post-Site Operations',
            description: "The guardsPro client web portal gives clients instant access to essential on-site operations. They can view post orders, review detailed reports, and track guards’ real-time and past movements through the live tracker.",
            image: gwpImgA,
            bulletPoints: [
                'Ensure clients get easy access to all post orders',
                'Maintain transparency aith access to detailed guard reports',
                'Hold guards accountable with real-time GPS Tracking'
            ],
            // videoPath: '/videos/grant-access.webm',
            // videoPath1: '/videos/grant-access.mov'
            image: grantAccess,
        },
        {
            id: 2,
            title: 'Enhance Client Engagement With Access To Schedules And Logs',
            description: 'Clients can view schedules, verify shift assignments, and review visitor logs effortlessly. This ensures complete visibility into daily operations and strengthens client confidence.',
            image: gwpImgB,
            bulletPoints: [
                'Grant clients access to comprehensive visitor logs',
                "Identify and flag unwanted visitors on the property",
                'Let clients view guard schedules for uninterrupted security'
            ],
            // videoPath: '/videos/viewing-shifts.webm',
            // videoPath1: '/videos/viewing-shifts.mov'
            image: viewingShifts,
        },
        {
            id: 3,
            title: 'Maintain Comprehensive Control Over User Access Management',
            description: 'The GuardsPro Client Web Portal provides full control over what clients can view. Clients can manage multiple users on their end and customize access permissions based on their internal roles.',
            image: gwpImgC,
            bulletPoints: [
                'Decide exactly what information each client can access',
                'Let clients invite and manage multiple users on their own',
                'Enable clients to control user permissions on their end'
            ],
            // videoPath: '/videos/report-creation.webm',
            // videoPath1: '/videos/report-creation.mov'
            image: reportCreation,
        }
        ]
    }
}

export default clientData