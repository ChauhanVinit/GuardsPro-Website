export const metadata = {
  title: "Admin Mobile App | Security Guard Management Platform | GuardsPro",
  description: "Manage guards, schedules, reports, and operations on the go with the admin mobile application.",
  keywords: [
    "Admin Mobile App",
        "GuardsPro",
        "Guard Monitoring",
        "Incident Reporting",
        "Schedule Management",
        "Shift Management",
        "Patrol Monitoring",
        "Workforce Management",
        "GuardsPro Admin Mobile App",
        "Back-Office Dashboard",
  ],
  abstract: "Mobile application for security administrators.",
};
import React from "react";
import Hero from "../admin-mobile/hero";
import CompatibilitySection from "../admin-mobile/CompatibilitySection";
import FeatureContent from "../admin-mobile/FeatureContent";
import ControlPrimise from "../admin-mobile/ControlPrimises";
import CoreFeatures from "../admin-mobile/CoreFeatures";
import adminMobileApp from "../admin-mobile/data/admin";
import ClientsTestimonials from '../components/HomeComponents/ClientsTestimonials';
import ValueProp from '../mobile-apps/ValueProp';

const AdminMobile = () => {
  const { valueProp, ControlPrimisesSection } = adminMobileApp; 

  return (
    <>
      <Hero />
      <CompatibilitySection />
      <FeatureContent />
      <ControlPrimise ControlPrimisesSection={ControlPrimisesSection} />
      <CoreFeatures
        reportingSection={adminMobileApp.reportingSection}
        liveTrackSection={adminMobileApp.liveTrackSection}
        MobileExperienceSection={adminMobileApp.MobileExperienceSection}/>
      <ClientsTestimonials />
      <ValueProp {...valueProp} />
    </>
  );
};

export default AdminMobile;
