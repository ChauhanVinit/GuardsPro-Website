import Interface from '@/assets/images/Interface.svg'
import Schedule from '@/assets/images/Schedule.svg'
import Report from '@/assets/images/Report.svg'
import gwpImgA from '@/assets/images/GWP-01.png'
import gwpImgB from '@/assets/images/GWP-02.png'
import gwpImgC from '@/assets/images/GWP-03.png'
import BannerBg from '@/assets/images/gwpHeroBg.png'
import BannerMedia from '@/assets/images/Guard-Web-Portal/Guard-Web-Portal-Banner.avif'
import schedule from '@/assets/images/Schedule-Icon.svg'
import attendance from '@/assets/images/Attendance-Icon.svg'
import timeClock from '@/assets/images/Time-Clock-Icon.svg'
import siteTour from '@/assets/images/Site-Tour-Report-Icon.svg'
import taskReport from '@/assets/images/Task-Report-Icon.svg'
import hourlyReport from '@/assets/images/Hourly-Report-Icon.svg'
import timeLogs from '@/assets/images/Time-Logs-Icon.svg'
import timeCard from '@/assets/images/Time-Card-Icon.svg'
import breaks from '@/assets/images/Breaks-Icon.svg'
import visitors from '@/assets/images/Visitors-Icon.svg'
import vehicles from '@/assets/images/Vehicles-Icon.svg'
import visit from '@/assets/images/Visit-Icon.svg'
import SchedulerImage from '@/assets/images/Guard-Web-Portal/Scheduler-Image-updated.avif'
import ReportsImage from '@/assets/images/Guard-Web-Portal/Reports-Image-updated.avif'
import TimeClockImage from '@/assets/images/Guard-Web-Portal/TimeClock-Image.avif'
import VisitorManagerImage from '@/assets/images/Guard-Web-Portal/VisitorManager-Image.avif'

import viewingShifts from '@/assets/images/Guard-Web-Portal/viewing-shifts.avif'
import reportCreation from '@/assets/images/Guard-Web-Portal/report-creation.avif'
import grantAccess from '@/assets/images/Guard-Web-Portal/grant-access.avif'

const guardData = {
    slug: 'guard-web-portal',

    metaTitle: "Guard Web Portal | Security Guard Management Platform | GuardsPro",
    metaDescription: "Security guards can access schedules, reports, and tasks through the guard web portal.",
    keywords: [
        "Guard Web Portal",
        "GuardsPro Guard Web Portal",
        "Guard Scheduling",
        "Attendance Tracking",
        "Incident Reporting",
        "Visitor Management",
    ],
    abstract: "Online portal for security guards to manage tasks.",

    hideVideo: true,
    hero: {
        titleWords: ['Power', 'Every', 'Guard', 'Operation', "from", 'GuardsPro', 'Web', 'Portal'],
        highlightIndices: '',
        subtitle: "Boost productivity with the GuardsPro Guard Web Portal’s centralized platform where guards manage schedules, report incidents, track attendance, and more, ensuring convenience, compliance, and operational clarity for modern security teams.",
        background: BannerBg,
        backgroundAlt: 'GuardsPro Guard Web Portal hero background',
        media: BannerMedia,
        mediaAlt: 'GuardsPro Guard Web Portal banner',
        primaryCta: {
            text: "Sign up For Free",
            href: 'https://gp.guardspro.com/login',
            variant: 'solid'
        },
        secondaryCta: {
            text: 'See interactive demo',
            href: '/demo-request',
            variant: 'outline'
        }
    },
    overviewVideo: {
        src: '/videos/GWP.mp4'
    },
    featureHighlights: {
        items: [{
            id: 1,
            icon: Interface,
            title: 'Intuitively Designed\n Interface For The\n Guards'
        },
        {
            id: 2,
            icon: Report,
            title: 'Report Documentation\n Made Quick And\n Effortless'
        },
        {
            id: 3,
            icon: Schedule,
            title: 'Manage Guard\n Schedules And\n Time-Offs'
        }
        ]
    },
    guardsDeskAutomation: {
        title: "Automate and Simplify Desk-Based Guard Operations",
        items: [{
            id: 1,
            title: 'Scheduler',
            description: 'Easily view, confirm, and manage assigned shifts directly from the portal. Guards can check upcoming duties, submit time-off requests, or swap shifts without supervisor intervention.',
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
        {
            id: 2,
            title: 'Reports',
            description: 'Enable guards to instantly create and submit reports — including Site Tour, Task, and Hourly Reports — complete with multimedia attachments and notes for transparency and faster decision-making.',
            image: ReportsImage,
            subFeatures: [{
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
            id: 3,
            title: 'Time Clock',
            description: 'Empower guards to clock in and out digitally while keeping attendance and working hours automatically synced. Maintain precise time records to ensure accountability.',
            image: TimeClockImage,
            subFeatures: [{
                icon: timeLogs,
                subTitle: 'Time Logs'
            },
            {
                icon: timeCard,
                subTitle: 'Time Card'
            },
            {
                icon: breaks,
                subTitle: 'Break'
            }
            ]
        },
        {
            id: 4,
            title: 'Visitor Manager',
            description: 'Simplify access control by allowing guards to log visitors, manage vehicle entries, and record visit details directly from the web interface.',
            image: VisitorManagerImage,
            subFeatures: [{
                icon: visitors,
                subTitle: 'Visitors'
            },
            {
                icon: vehicles,
                subTitle: 'Vehicle'
            },
            {
                icon: visit,
                subTitle: 'Visits'
            }
            ]
        },
        ]
    },
    mediaContent: {
        items: [{
            id: 1,
            title: 'Simplify Time Tracking and Ensure Policy Compliance',
            description: 'Enable guards to clock in and out effortlessly while maintaining full visibility into attendance records and time logs. The Guard Web Portal also allows them to review post orders, acknowledge company policies, and stay compliant all in one intuitive interface.',
            image: gwpImgA,
            bulletPoints: [
                'Clock in and out with a single click from any device',
                'Access time logs, attendance history, and shift details instantly',
                'Review site-specific post orders and policies for compliance'
            ],
            // videoPath: '/videos/grant-access.webm',
            // videoPath1: '/videos/grant-access.mov'
            image: grantAccess,
        },
        {
            id: 2,
            title: 'Enhance Scheduling Flexibility And Guard Accountability',
            description: "Empower guards to view, confirm, and manage their assigned shifts directly from the web portal. They can request time off, swap confirmed shifts, or claim open ones — ensuring complete transparency and a better work-life balance without compromising site coverage.",
            image: gwpImgB,
            bulletPoints: [
                'View assigned, open, or confirmed shifts in real time',
                'Submit and track time-off requests online (paid/unpaid)',
                'Confirm or exchange shifts for improved scheduling flexibility'
            ],
            // videoPath: '/videos/viewing-shifts.webm',
            // videoPath1: '/videos/viewing-shifts.mov'
            image: viewingShifts,
        },
        {
            id: 3,
            title: 'Streamline Guard Reporting And Visitor Management Online',
            description: "With built-in report creation and visitor management tools, GuardsPro enables guards to instantly file incident, site tour, or task reports with photos and notes. The Visitor Manager further ensures tight access control by allowing guards to log, track, and flag visitors for added site security.",
            image: gwpImgC,
            bulletPoints: [
                'Create, edit, and share real-time reports with media',
                'Maintain detailed visitor and vehicle logs',
                'Flag or archive visitor profiles to prevent unauthorized entry'
            ],
            // videoPath: '/videos/report-creation.webm',
            // videoPath: '/videos/report-creation.mov'
            image: reportCreation,
        }
        ]
    }
}

const dataMap = {
    'guard-web-portal': guardData
}

export default dataMap