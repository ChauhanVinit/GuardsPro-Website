import defaultBg from '@/assets/images/gwpHeroBg.png'
import defaultMedia from '@/assets/images/Guard-Mobile-App/Guard-Mobile-App-Banner.avif'
import mobileAppImgB from '@/assets/images/mobile-app-02-update.avif'
import IOS from '@/assets/images/IOS.svg'
import android from '@/assets/images/android.svg'
import LightMode from '@/assets/images/Light-Mode.svg'
import DarkMode from '@/assets/images/Dark-Mode.svg'
import guardTextMedia1 from '@/assets/images/Guard-Mobile-App/guardTextMedia4-Update.avif'
import guardTextMedia2 from '@/assets/images/Guard-Mobile-App/guardTextMedia2-update.avif'
import guardTextMedia3 from '@/assets/images/Guard-Mobile-App/guardTextMedia3-update.avif'
import guardTextMedia4 from '@/assets/images/Guard-Mobile-App/guardTextMedia4-Update.avif'

const guardMobileAppData = {
    slug: 'guard-tour-mobile-app',

    metaTitle: "Guard Mobile App | Security Guard Management Platform | GuardsPro",
    metaDescription: "Guards can log patrols, incidents, and reports instantly with a mobile security guard app.",
    keywords: [
        "guard tour mobile app",
        "mobile patrol app",
        "mobile patrol app for android",
        "mobile patrol app for ios",
        "security guard mobile app",
        "security patrol app",
    ],
    abstract: "Mobile app for guards to manage patrols and reporting.",

    hero: {
        title: 'Guard Mobile App for Smarter Field Operations',
        subtitle: 'Empower guards to manage patrols, reports, and communication in real time — all from one simple, powerful mobile app.',
        background: defaultBg,
        media: defaultMedia,
        appStoreUrl: 'https://apps.apple.com/us/app/guardspro-security-guard-app/id1238303335?ls=1',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=com.guardso_new&pli=1',
        stats: {
            usersText: '100k',
            ratingValue: 4.9,
            ratingCount: 451
        },
    },
    compatibility: {
        title: 'Compatible With Both Android And iOS Operating Systems',
        description: "The guardsPro guard tour mobile app operates smoothly on both Android and iOS for optimized guard performance. It also offers dark and light mode options to match guard preferences for better usability during day or night shifts.",
        platforms: [{
            src: '/videos/guard-app-ios.webm',
            src: '/videos/guard-app-ios.mov',
            icon: IOS,
            alt: 'IOS',
            className: 'h-[25px] w-auto'
        },
        {
            src: '/videos/guard-app-android.mp4',
            src: '/videos/guard-app-android.mov',
            icon: android,
            alt: 'Android',
            className: 'h-[22px] w-auto'
        },
        ],
        modes: [{
            src: '/videos/guard-mobile-app-ios-light-mode.webm',
            src: '/videos/guard-mobile-app-ios-light-mode.mov',
            icon: LightMode,
            alt: 'LightMode',
            className: 'h-8 w-auto'
        },
        {
            src: '/videos/guard-mobile-app-ios-dark.webm',
            src: '/videos/guard-mobile-app-ios-dark.mov',
            icon: DarkMode,
            alt: 'DarkMode',
            className: 'h-8 w-auto'
        },
        ],
        defaultVideo: '/videos/guard-app-ios.webm',
    },
    overviewVideo: {
        src: '/videos/overview.mp4'
    },
    coreFeatures: {
    heading: 'An Intuitive Solution To All Your Guard’s Needs!',
    featuresData: [
        {
            title: 'Home',
            video: '/videos/gwp-home.mp4',
            webm: '/videos/gwp-home.webm',
            mov: '/videos/gwp-home.mov',
        },
        {
            title: 'Post Site',
            video: '/videos/gwp-post-site.mp4',
            webm: '/videos/gwp-post-site.webm',
            mov: '/videos/gwp-post-site.mov',
        },
        {
            title: 'Time Clock',
            video: '/videos/gwp-time-clock.mp4',
            webm: '/videos/gwp-time-clock.webm',
            mov: '/videos/gwp-time-clock.mov',
        },
        {
            title: 'Scheduler',
            video: '/videos/gwp-schedule.mp4',
            webm: '/videos/gwp-schedule.webm',
            mov: '/videos/gwp-schedule.mov',
        },
        {
            title: 'Messenger',
            video: '/videos/gwp-messenger.mp4',
            webm: '/videos/gwp-messenger.webm',
            mov: '/videos/gwp-messenger.mov',
        },
    ],
},
    featureContent: {
        sectionTitles: [
            'Unified <span class="text-[#1A1A1A]">App for</span><br /> <span class="text-[#1A1A1A]">Faster</span> Guard Operations',
            'Real-time <span class="text-[#1A1A1A]">Updates <br /></span>and<span class="text-[#1A1A1A]"> Communication</span>',
            '<span class="text-[#1A1A1A]">AI-assisted reporting and</span> <br />   Accurate Time <span class="text-[#1A1A1A]">Tracking</span>',
        ],
        items: [],
    },
    mediaFeatures: {
        items: [{
            id: 1,
            title: 'Eliminate The Need Of Carrying Multiple Devices On-Site',
            description: 'Guards receive real-time alerts for schedule changes, open shifts, and assigned tasks. The app can require acknowledgment of post orders and policies before access, send reminders, and even includes a built-in flashlight for on-site support.',
            bulletPoints: [
                'Allow guards to clock in and out with a single click',
                'Access attendance records and time logs',
                'Review site-specific post orders to ensure compliance',
            ],
            image: guardTextMedia1,
        },
        {
            id: 2,
            title: 'Streamline Site Tours And Reporting With GuardsPro',
            description: "Guards can complete site tours by scanning tags, adding notes, and finishing tasks and checklists with ease. Reports can be auto-saved and submitted in minutes, while built-in AI Assist enhances grammar, tone, and clarity instantly.",
            bulletPoints: [
                'Encourage guards to add detailed notes during site tours',
                'Attach photos, videos, and audio files to improve report context',
                'Allow guards to create tasks using a simple toggle',
            ],
            image: guardTextMedia2,
        },
        {
            id: 3,
            title: 'Efficient Visitor Access and Parking Management',
            description: "Guards can instantly create incident reports while maintaining accurate visitor and vehicle logs for better access control. The Parking Manager helps monitor entries, track vehicle movement, and manage on-site parking efficiently.",
            bulletPoints: [
                'Maintain structured visitor and vehicle logs',
                'Manage on-site parking with license plate scanning',
                'Log visitor entries, exits, and visit details in real time',
            ],
            image: guardTextMedia4,
        },
        {
            id: 4,
            title: 'Boost efficiency in communication and time management',
            description: 'The app includes built-in Messenger for seamless guard-admin communication and an integrated Time Clock with facial recognition. Guards can clock in and out easily while tracking performance across tasks, tours, and reports.',
            bulletPoints: [
                'Communicate across personal, group, or site chats',
                'Improve timesheets with automated time tracking',
                'Watch and share videos securely through Watch Mode',
            ],
            image: guardTextMedia3,
        },
        ],
    },
    valueProp: {
        title: 'Keep Security Guards Proactive And Productive',
        description: 'A trusted app, highly recommended by guards, eliminates the need for multiple equipment on-site.',
        appStoreUrl: 'https://apps.apple.com/us/app/guardspro-security-guard-app/id1238303335?ls=1',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=com.guardso_new&pli=1',
        image: mobileAppImgB,
    },
}

export default guardMobileAppData