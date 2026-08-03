import realTimeLocation from '@/assets/images/Real-Time-Location.svg'
import trackPastMovements from '@/assets/images/Track-Past-Movements.svg'
import Geofencing from '@/assets/images/Geofencing.svg'
import activeEngagement from '@/assets/images/Active-Engagement.svg'
import siteTours from '@/assets/images/GPS-Powered-Site-Tours.svg'
import monitorSecurityGuards from '@/assets/images/Monitor-Security-Guards.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-03.png'
import liveTracking from '@/assets/images/BOD/GPS/live-tracking-update.avif'
import gpsTrackingHistory from '@/assets/images/BOD/GPS/gps-tracking-history-update.avif'
import geofence from '@/assets/images/BOD/GPS/geofence-update.avif'
import heroImage from '@/assets/images/BOD/GPS/GPSHeroImage-update.avif'

const data = {
    metaTitle: "Guard Tracking System | Security Guard Management Platform | GuardsPro",
    metaDescription: "Track security guards in real time with GPS monitoring and ensure patrol compliance across all sites.",
    keywords: [
        "Real-Time GPS Tracking",
        "GPS Tracking",
        "GPS Tracker",
        "Site Security Management GuardsPro",
        "GuardsPro GPS Tracker",
    ],
    abstract: "Real-time GPS tracking system for monitoring guard locations.",
    hero: {
        title: 'Real-Time GPS Tracking for Security Teams Across Multiple Sites',
        imageSrc: heroImage,
        highlightWord: '',
        description: "Track your security workforce through GuardsPro’s live map, displaying guard movement across assigned locations. Review movement history and set geofence around post sites to support structured patrol coverage.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/GPS+Tracker_1.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: realTimeLocation,
            title: 'Real-Time Location Monitoring For Enhanced Site Security'
        },
        {
            id: 2,
            icon: trackPastMovements,
            title: 'Track Past Movements And Make Informed Strategic Decisions'
        },
        {
            id: 3,
            icon: Geofencing,
            title: <>Set Virtual Parameters <br /> For Patrols With <br /> Geofencing</>
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Live Map-Based GPS Tracking for Security Teams Across All Sites',
            description: 'Give your back-office team a live view of guard movement using GuardsPro’s GPS tracking interface. Track each guard across active shifts along with key operational details such as movement speed, device status, and battery level for every assigned post site.',
            bulletPoints: ['Track guards continuously from clock-in to clock-out', 'Use live location updates for urgent field response', 'Confirm guards remain within assigned patrol zones'],
            image: liveTracking,
            alt: 'Live Tracking'
        },
        {
            id: 2,
            title: 'Historical GPS Movement Records for Patrol Route Refinement',
            description: 'Access a complete record of guard movement across selected time periods to understand how patrols were carried out. Use historical location data to review positioning, compare planned routes with actual movement, and assess patrol coverage.',
            bulletPoints: ['Review previous patrol routes across selected dates', "Track location data during and after duty hours", 'Use movement records to assess site coverage patterns'],
            image: gpsTrackingHistory,
            alt: 'Geofencing'
        },
        {
            id: 3,
            title: 'Define Geofence Zones to Regulate Site Entry and Movement Boundaries',
            description: 'Create virtual perimeters around post sites using geofencing tools that define approved and restricted movement areas. Receive alerts when guards enter or exit defined zones and ensure patrol activity stays within assigned boundaries.',
            bulletPoints: ["Restrict clock-in and clock-out to geofenced areas", 'Receive alerts for boundary entry and exit events', 'Support location-based check-ins for patrol movement'],
            image: geofence,
            alt: 'Patrol Routes'
        },
        ],
    },
    actionableIntelligence: {
        heading: 'GuardsPro’s Powerful GPS Tracker',
        benefitsData: [{
            id: 1,
            icon: monitorSecurityGuards,
            title: 'Monitor Security Guards in Real-Time',
            description: 'Enable GPS tracking for guards as needed, with the option to customize time intervals for automatic location updates while patrolling and define GPS tracking accuracy.'
        },
        {
            id: 2,
            icon: siteTours,
            title: 'GPS-Powered Site Tours with GuardsPro',
            description: 'Back-office users can confidently track guards during tours and monitor real-time movement between checkpoints as they scan QR/NFC/Virtual tags, and take notes and attach multimedia files.'
        },
        {
            id: 3,
            icon: activeEngagement,
            title: 'Active Engagement and Accountability',
            description: 'With idle alerts and check-in/out notifications, enhance on-site visibility by eliminating assumptions and reinforcing accountability, discouraging guards from neglecting patrol sites.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'GuardsPro has truly made our work environment feel safer than ever before. Speaking of its variety of privileges, we can’t get over the add-on modules : parking manager and visitor manager. We now stay assured of being protected from external threats',
        name: 'James V.',
        org: 'Vault Security',
    },
}

export default data