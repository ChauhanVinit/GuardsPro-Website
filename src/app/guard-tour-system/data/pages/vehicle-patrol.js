import tailoredRoutes from '@/assets/images/BOD/Vehicle-Petrol/tailored-routes.avif'
import synchronizeHits from '@/assets/images/BOD/Vehicle-Petrol/synchronize-hits.avif'
import vehiclePatroloperations from '@/assets/images/BOD/Vehicle-Petrol/vehicle-patrol-operations.avif'
import vehiclePatrol from '@/assets/images/Control Over Your Vehicle Patrol.svg'
import gPSTrackedVehiclePatrols from '@/assets/images/GPS-Tracked Vehicle Patrols.svg'
import manageVehicles from '@/assets/images/Manage Vehicles.svg'
import monitorPatrolProgress from '@/assets/images/Monitor Patrol Progress.svg'
import senseofAccountability from '@/assets/images/Sense of Accountability.svg'
import timeEfficiency from '@/assets/images/Time-Efficiency.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-08.png'
import heroImage from '@/assets/images/BOD/Vehicle-Petrol/Vehicle-Banner-update.avif'

const data = {
    metaTitle: "Vehicle Patrol Tracking Software | Security Guard Management Platform | GuardsPro",
    metaDescription: "Monitor security vehicle patrols with real-time tracking, checkpoints, and automated patrol reports.",
    keywords: [
        "Vehicle Patrol Management System",
        "Vehicle Patrol",
        "Mobile Patrol Operations",
        "Patrol Operations",
        "GuardsPro",
        "GuardsPro Vehicle Patrol",
    ],
    abstract: "Vehicle patrol monitoring and reporting system.",

    hero: {
        title: 'Run Smooth Vehicle Patrol Operations with GuardsPro',
        imageSrc: heroImage,
        highlightWord: 'Vehicle Patrol',
        description: 'GuardsPro Vehicle Patrol enables management of patrol routes, live tracking of field movement, and oversight of assigned security coverage. Gain uninterrupted insight into patrol execution, reinforce guard accountability',
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/GP+Vehicle+patrol+With+Voice.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: vehiclePatrol,
            title: <>Plan And Manage Patrol Routes With Complete <br /> Ease</>
        },
        {
            id: 2,
            icon: gPSTrackedVehiclePatrols,
            title: <>Track Vehicle Patrol <br /> Activity With Accurate <br /> GPS Precision</>
        },
        {
            id: 3,
            icon: manageVehicles,
            title: <>Ensure Consistent <br /> Security Coverage Across <br /> All Sites</>
        },
        ],
    },
    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Control Vehicle Patrol Operations with Complete Field Visibility',
            description: 'Manage end-to-end vehicle patrol execution from a unified system that brings together routes, guards, and patrol schedules. Gain structured oversight of all field movements while ensuring every assignment follows defined operational standards and site requirements.',
            bulletPoints: ['Coordinate vehicles, guards, and patrol schedules', 'Track live field activity with structured operational oversight', 'Assign patrols based on priority, and coverage needs'],
            image: tailoredRoutes,
            alt: 'Tailored Routes'
        },
        {
            id: 2,
            title: 'Design and Enforce Multi-Site Patrol Routes with Structured Scheduling',
            description: 'Create and manage multi-location patrol routes from a centralized dashboard with complete control over execution flow. Define patrol structure, assign resources, and maintain consistency across all sites through intelligent scheduling and route discipline enforcement.',
            bulletPoints: ['Combine multiple post sites into a single patrol route', 'Set location-specific instructions, hit frequency, and timing rules', 'Organize routes using optimized distance logic'],
            image: synchronizeHits,
            alt: 'Synchronize Hits'
        },
        {
            id: 3,
            title: 'Track Patrols in Real Time with Automated Checks and Detailed Reports',
            description: 'Ensure patrols are executed accurately through automated sequence validation and real-time tracking. Capture every field movement with precise check-ins, location verification, and detailed reporting for complete operational transparency.',
            bulletPoints: ['Enforce strict route sequencing with automated validation', 'Enable geofence-based check-in and check-out verification', 'Track patrol progress and export reports in PDF or Excel formats'],
            image: vehiclePatroloperations,
            alt: 'Client Transparency'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Automate Vehicle Patrol Security Operations With GuardsPro",
        description: 'Maintain consistent on-site surveillance through effective reporting. Access detailed check-in/out logs, total time spent on-site, and scanned checkpoints — including QR codes, Bluetooth beacons, and auto-generated NFC tag IDs — displayed on a live map with attached notes and multimedia files for complete visibility.',
        benefitsData: [{
            id: 1,
            icon: timeEfficiency,
            title: 'Introduce Time Efficiency into Vehicle Patrols',
            description: "GuardsPro's vehicle patrol security solution optimizes patrol operations by pre-defining vehicles, routes, hit frequencies, and more, ensuring enhanced efficiency and effectiveness."
        },
        {
            id: 2,
            icon: senseofAccountability,
            title: 'Instill a Sense of Accountability Among Guards',
            description: 'By ensuring vehicle patrols hit all post sites as scheduled, GuardsPro promotes accountability among security guards. This helps in maintaining a consistent level of security across all areas.'
        },
        {
            id: 3,
            icon: monitorPatrolProgress,
            title: 'Monitor Patrol Progress in Real-Time',
            description: 'With GPS tracking capabilities, GuardsPro enables real-time monitoring of guards’ and vehicles, providing instant insights into fleet operations and ensuring guards are where they need to be.'
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'Switching to GuardsPro was one of the best decisions we made. The platform simplified scheduling, reduced manual errors, and improved overall accountability. Our supervisors rely on it daily—and it never disappoints.',
        name: 'Carlos D.',
        org: 'ShieldForce Security Group',
    },
}

export default data