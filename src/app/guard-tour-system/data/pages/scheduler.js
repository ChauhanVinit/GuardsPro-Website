import scheduleManagement from '@/assets/images/BOD/Scheduler/schedule-management.avif'
import guardsAttendance from '@/assets/images/BOD/Scheduler/guards-attendance.avif'
import timeOffRequest from '@/assets/images/BOD/Scheduler/time-off-request.avif'
import unnecessarySchedule from '@/assets/images/Eliminate Unnecessary Schedule.svg'
import attendanceAndPromote from '@/assets/images/Attendance And Promote.svg'
import manageTimeOff from '@/assets/images/Manage Time-Off.svg'
import timeAttendance from '@/assets/images/Time & Attendance.svg'
import patrollingSchedules from '@/assets/images/Patrolling Schedules.svg'
import acceleratedScheduling from '@/assets/images/Accelerated Scheduling.svg'
import SecurityGuardImage from '@/assets/images/Security-guard-11.png'
import heroImage from '@/assets/images/BOD/Scheduler/schedulerHeroImage-update.avif'

import SchedulingProcess from '@/assets/images/BOD/Scheduler/Scheduling-Process.avif'
import SchedulingIcon from '@/assets/images/Scheduling-Icon.svg'
import ShiftSchedulingIcon from '@/assets/images/Shift-Scheduling-Icon.svg'
import AttendanceSchedulingIcon from '@/assets/images/Attendance-Scheduling-Icon.svg'
import ShiftStatus from '@/assets/images/Shift-Status-Scheduling-Icon.svg'
import OpenShiftsScheduling from '@/assets/images/Open-Shifts-Scheduling-Icon.svg'
import ShiftExchangeScheduling from '@/assets/images/Shift-Exchange-Scheduling-Icon.svg'

const data = {
    metaTitle: "Security Guard Scheduler | Security Guard Management Platform | GuardsPro",
    metaDescription: "Easily schedule guard shifts, manage staffing, and avoid scheduling conflicts with automated guard scheduling tools.",
    keywords: [
        
    ],
    abstract: "Automated scheduling system for security guard shifts.",

    hero: {
        title: 'Centralize Security Workforce Scheduling and Shift Management',
        imageSrc: heroImage,
        highlightWord: '',
        description: "GuardsPro Scheduler gives security managers visibility into guard deployment. Create shifts, manage time-offs, and assign guards accurately to reduce coverage gaps and manual scheduling effort.",
        primaryCtaText: "Sign Up For Free",
        secondaryCtaText: 'See Interactive Demo',
    },
    video: {
        src: "/videos/Scheduling.mp4",
        type: "video/mp4",
    },
    featuresHighlights: {
        featuresData: [{
            id: 1,
            icon: unnecessarySchedule,
            title: <>Keep Guards Aligned with Clear, Accessible Shift <br /> Plans</>
        },
        {
            id: 2,
            icon: attendanceAndPromote,
            title: 'Strengthen Accountability with Live Attendance Tracking'
        },
        {
            id: 3,
            icon: manageTimeOff,
            title: 'Streamline Leave Management Without Disrupting Coverage'
        },
        ],
    },

    schedulingProcessing: {
        tag: "Schedule",
        heading: "Plan and Assign Shifts with Built-In Scheduling Tools",
        description: "Simplify workforce management using GuardsPro’s intelligent scheduler. Create, assign, and manage shifts effortlessly — aligning guard availability, skill sets, and client requirements for seamless coverage.",
        ctaText: "View all features",
        image: SchedulingProcess,

        schedulingData: [
            {
                id: 1,
                icon: SchedulingIcon,
                title: "Schedule",
                description: "Schedule shifts in advance with complete visibility."
            },
            {
                id: 2,
                icon: ShiftSchedulingIcon,
                title: "Shift Templates",
                description: "Reuse saved shift templates to save time."
            },
            {
                id: 3,
                icon: AttendanceSchedulingIcon,
                title: "Attendance",
                description: "Monitor attendance and reconcile hours instantly."
            },
            {
                id: 4,
                icon: ShiftStatus,
                title: "Shift Status",
                description: "Enable shift swaps with manager approval."
            },
            {
                id: 5,
                icon: OpenShiftsScheduling,
                title: "Open Shifts",
                description: "Empower guards to pick open shifts conveniently."
            },
            {
                id: 6,
                icon: ShiftExchangeScheduling,
                title: "Shift Exchange",
                description: "Guards can swap shifts; admins approve or reject requests."
            }
        ]
    },

    optimizeGuardManagement: {
        mediaContentData: [{
            id: 1,
            title: 'Build and Adjust Schedules Without Delays in Daily Operations',
            description: 'Publish, modify, and reassign shifts instantly while maintaining clear visibility into workforce allocation, site coverage, and cost impact. Keep schedules updated across all locations without slowing down ongoing operations or creating coordination gaps between teams.',
            bulletPoints: ['Publish, unpublish, or assign shifts in bulk within seconds', 'Track revenue, labor cost, and profitability in real time', 'Save and reuse templates for standardized scheduling'],
            image: scheduleManagement,
            alt: 'Right Person, Right Post'
        },
        {
            id: 2,
            title: "Track Guard Attendance and Validate Shift Execution in Real Time",
            description: "Monitor attendance and shift execution as it happens to maintain accurate oversight of every assignment. Compare scheduled plans with actual performance to quickly detect mismatches, missed shifts, or incomplete coverage across all sites.",
            bulletPoints: ['Compare planned vs. actual working hours', 'Track shift confirmations, completions, and absences', 'Reconcile attendance records in bulk with one click'],
            image: guardsAttendance,
            alt: 'Stay Compliant'
        },
        {
            id: 3,
            title: 'Enable Controlled Shift Swaps and Flexible Time-Off Handling Across Teams',
            description: "Support workforce flexibility by allowing structured shift exchanges and time-off requests without disrupting site coverage. Maintain full control through approval workflows that ensure every change is reviewed before impacting schedules.",
            bulletPoints: ['Manage full-day and partial-day leave requests with ease', 'Approve or reject shift exchanges with clear oversight', 'Maintain uninterrupted coverage across all shifts'],
            image: timeOffRequest,
            alt: 'Communicate Clearly'
        },
        ],
    },
    actionableIntelligence: {
        heading: "Bringing Automation Into Scheduling",
        benefitsData: [{
            id: 1,
            icon: acceleratedScheduling,
            title: 'Accelerated Scheduling',
            description: "GuardsPro's scheduling templates eliminate manual scheduling challenges. Automate guard scheduling by publishing shifts aligned with skills and department for a client site"
        },
        {
            id: 2,
            icon: patrollingSchedules,
            title: 'Efficient Patrolling Schedules',
            description: "Use GuardsPro's security guard Scheduler to create efficient patrolling schedules. Optimize, align, and streamline patrolling for optimal resource utilization."
        },
        {
            id: 3,
            icon: timeAttendance,
            title: 'Manage Time & Attendance',
            description: "Effortlessly create and assign schedules according to guard availability. Manage shifts, time off, and attendance with real-time notifications."
        },

        ],
    },
    customerTestimonial: {
        image: SecurityGuardImage,
        quote: 'GuardsPro gives us a level of control and clarity we never had before. Tracking, reporting, and team communication are all in one place, making our operations far more reliable and proactive.',
        name: 'Harish K.',
        org: 'Prime Patrol Services',
    },
}

export default data