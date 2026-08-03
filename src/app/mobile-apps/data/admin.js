import defaultBg from '@/assets/images/gwpHeroBg.png'

const adminMobileApp = {
    slug: "admin-mobile-app",
    hero: {
        title: "Deliver Transparency And Trust With GuardsPro’s Client Mobile App",
        subtitle: "Maintain complete transparency with your clients by offering real-time visibility into all site activities, helping them stay informed and confident about the security of their premises.",
        background: defaultBg,
        media: clientAppHeroMedia,
        appStoreUrl: 'https://apps.apple.com/us/app/guardspro-security-guard-app/id1238303335?ls=1',
        playStoreUrl: 'https://play.google.com/store/apps/details?id=com.guardso_new&pli=1',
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
            icon: IOS,
            alt: 'IOS',
            className: 'h-[25px] w-auto'
        },
        {
            src: '/videos/guard-app-android.webm',
            icon: android,
            alt: 'Android',
            className: 'h-[22px] w-auto'
        },
        ],
        modes: [{
            src: '/videos/guard-mobile-app-ios-light-mode.webm',
            icon: LightMode,
            alt: 'LightMode',
            className: 'h-8 w-auto'
        },
        {
            src: '/videos/guard-mobile-app-ios-dark.webm',
            icon: DarkMode,
            alt: 'DarkMode',
            className: 'h-8 w-auto'
        },
        ],
        defaultVideo: '/videos/guard-app-ios.webm',
    },
}

export default adminMobileApp