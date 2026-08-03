import defaultBg from '@/assets/images/gwpHeroBg.png'
import clientAppHeroMedia from '@/assets/images/Client-Mobile-App/clientAppHeroMedia.avif'
import mobileAppImgB from '@/assets/images/mobile-app-02-update.avif'
import IOS from '@/assets/images/IOS.svg'
import android from '@/assets/images/android.svg'
import LightMode from '@/assets/images/Light-Mode.svg'
import DarkMode from '@/assets/images/Dark-Mode.svg'
import guardTextMedia1 from '@/assets/images/Client-Mobile-App/clientTextMedia1.avif'
import guardTextMedia2 from '@/assets/images/Client-Mobile-App/clientTextMedia2.avif'
import guardTextMedia4 from '@/assets/images/Client-Mobile-App/clientTextMedia3.avif'

const clientMobileAppData = {
    slug: 'client-app',

    metaTitle: "Client Mobile App | Security Guard Management Platform | GuardsPro",
    metaDescription: "Clients can track security activities, reports, and incidents directly from their mobile devices.",
    keywords: [
        "Client Mobile App",
        "GuardsPro Client Mobile App",
        "Client App GuardsPro",
    ],
    abstract: "Mobile app for clients to monitor security operations.",

    hero: {
        title: 'Keep Clients Informed With GuardsPro Client App',
        subtitle: 'Maintain complete transparency with your clients by offering real-time visibility into all site activities, helping them stay informed and confident about the security of their premises.',
        background: defaultBg,
        media: clientAppHeroMedia,
        appStoreUrl: 'https://apps.apple.com/az/app/guardspro-client-app/id1615515489',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=app.guardsproclient&hl=en_IN',
        stats: {
            usersText: '50k+',
            ratingValue: 4.7,
            ratingCount: 220
        },
    },
    compatibility: {
        title: 'GuardsPro Client App Is Effortlessly Compatible Across Platforms',
        description: "GuardsPro’s Client Mobile App functions seamlessly on both Android and iOS, ensuring clients stay updated anytime, from anywhere. The app also supports dark and light modes, enabling users to personalize their viewing experience based on preference.",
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
    heading: 'Allow Clients To Have Control Over Their Premises',
    featuresData: [
        {
            video: '/videos/selective-data-access.mp4',
            webm: '/videos/selective-data-access.webm',
            mov: '/videos/selective-data-access.mov',
        }
    ],
},
    featureContent: {
        sectionTitles: [
            'Real-time <span class="text-[#1A1A1A]">Visibility</span><br /> Into Site <span class="text-[#1A1A1A]">Activities</span>',
            'Better <span class="text-[#1A1A1A]">Client Communication</span><br /> and Trust',
            'Instant <span class="text-[#1A1A1A]">Overview of Guard</span><br /> Performance',
        ],
        items: [],
    },
    mediaFeatures: {
        items: [{
            id: 1,
            title: 'Reporting-Centric Mobile App For Client Transparency',
            description: "Maintain absolute transparency with instant access to approved reports—ranging from check-in/out records and incident summaries to detailed site tour reviews—ensuring clients always stay updated on on-site security performance.",
            bulletPoints: [
                'Provide access to standard and incident reports',
                'Allow clients to view attached multimedia for better clarity',
                'Filter past data using flexible date-range options',
            ],
            image: guardTextMedia1,
        },
        {
            id: 2,
            title: 'Build Trust With Clients Through Live Tracking',
            description: "Offer clients a real-time view of their post sites with live guard tracking on interactive maps to monitor patrol routes, activity status, and productivity. Clients can also review post orders anytime for better compliance oversight.",
            bulletPoints: [
                'Monitor guard activities and movements on live maps',
                'View real-time progress of patrols across post sites',
                'Ensure guards follow the latest site-specific post orders',
            ],
            image: guardTextMedia2,
        },
        {
            id: 3,
            title: 'Intuitive Mobile Experience For Client Convenience',
            description: "With secure mobile access to critical data anytime, clients remain connected to their site’s security without relying on desktop systems. They can log in using the same credentials as the web portal for a unified and frictionless experience.",
            bulletPoints: [
                'Log in seamlessly using existing web portal credentials',
                'Choose preferred company and post site with ease',
                'Receive instant mobile notifications for critical updates',
            ],
            image: guardTextMedia4,
        },

        ],
    },
    valueProp: {
        title: 'Keep Security Guards Proactive And Productive ',
        description: 'A trusted app, highly recommended by guards, eliminates the need for multiple equipment on-site.',
        appStoreUrl: 'https://apps.apple.com/az/app/guardspro-client-app/id1615515489',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=app.guardsproclient&hl=en_IN',
        image: mobileAppImgB,
    },
}

export default clientMobileAppData