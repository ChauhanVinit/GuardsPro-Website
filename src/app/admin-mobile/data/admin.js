import React from "react";
import ClientTransperencyAdmin from '../../../assets/images/Admin-Mobile-App/Monitor-Guard.avif'
import CheckAdmin from '../../../assets/images/check-admin.svg'
import LivetrackAdmin from '../../../assets/images/Admin-Mobile-App/Review-Reports.avif'
import MobileExperience from '../../../assets/images/Admin-Mobile-App/Shifts-Effortlessly.avif'


const adminMobileApp = {
    slug: "admin-mobile-app",
    reportingSection: {
        title: "Monitor Guard Activity Anytime, Anywhere",
        description: "Gain instant visibility into guard attendance, patrol progress, and on-site activity directly from your mobile device. Verify clock-ins and clock-outs, confirm post coverage, and review compliance with site-specific post orders — without accessing the back-office dashboard.",
        image: ClientTransperencyAdmin,
        points: [
            {
                icon: CheckAdmin,
                text: "View real-time guard attendance and activity",
            },
            {
                icon: CheckAdmin,
                text: "Approve or edit timesheets instantly",
            },
            {
                icon: CheckAdmin,
                text: "Access site-specific post orders  updates",
            },
        ],
    },

    liveTrackSection: {
        title: "Review And Approve Reports On The Go",
        description: "Respond quickly to incidents with immediate access to detailed reports submitted by guards. Review narratives, photos, videos, and supporting documents, then approve, reject, or request edits directly from your phone to keep operations moving efficiently.",
        image: LivetrackAdmin,
        points: [ 
            {
                icon: CheckAdmin,
                text: "Access incident and daily activity reports in real time",
            },
            {
                icon: CheckAdmin,
                text: "Approve, reject, or comment on reports",
            },
            {
                icon: CheckAdmin,
                text: "Download and share reports instantly",
            },
        ],
    },

    MobileExperienceSection: {
        title: "Manage Schedules And Open Shifts Effortlessly",
        description: "Handle last-minute schedule changes without delays. Assign shifts, fill open positions, and notify guards of updates instantly to maintain consistent site coverage across all locations.",
        Image: MobileExperience,
        points: [
            {
                icon: CheckAdmin,
                text: "Assign and modify shifts from anywhere",
            },
            {
                icon: CheckAdmin,
                text: "Fill open shifts faster",
            },
            {
                icon: CheckAdmin,
                text: "Send instant notifications to guards",
            },
        ],
    },

    ControlPrimisesSection: {
        title: "A Complete Security Command Center In Your Pocket",
        video: "/videos/guard-web-portal-Pocket.mp4",
        video: "/videos/guard-web-portal-Pocket.mov"
    }

};

export default adminMobileApp;
