'use client';
import React from 'react';
import Hero from './components/HomeComponents/Hero';
import Platforms from './components/HomeComponents/Platforms';
import TrustedBySection from './components/HomeComponents/TrustedBySection';
import Keyfeatures from './components/HomeComponents/Keyfeatures';
import MobileApps from './components/HomeComponents/MobileApps';
import Industries from './components/HomeComponents/Industries';
import ClientsTestimonials from './components/HomeComponents/ClientsTestimonials';
import Benefits from './components/HomeComponents/Benefits';
import CaseStudies from './components/HomeComponents/CaseStudies';
import FreeTrial from './components/HomeComponents/FreeTrial';
import AboutUs from './components/HomeComponents/AboutUs';
import Blog from './components/HomeComponents/Blog';
import VideoProjector from '@/app/components/VideoProjector'
import CompanyStats from './components/HomeComponents/CompanyStats';
import ExcellenceSolution from './components/HomeComponents/ExcellenceSolution';
import CMSSection from './components/CMSSection';

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedBySection />
      <VideoProjector videoSrc='/videos/GP-Intro-Video.mp4' />
      <CompanyStats />
      <Keyfeatures />
      <ExcellenceSolution />
      <CMSSection
        tag="Guard Web Portal"
        heading="Streamline Guard Management And Simplify Daily Operations"
        paragraphs={[
          "Give your guards a smarter way to manage their duties with the GuardsPro Guard Web Portal. Designed for seamless access and efficiency, it enables guards to clock in/out, view schedules, submit reports, and complete assigned tasks directly from a single web interface."
        ]}
        videoSrc={'/videos/GWP-Daily-Operation.mp4'}
        videoSrc1={'/videos/GWP-Daily-Operation.mov'}
        link="/guard-web-portal"
        linkText="Guard Web Portal"
        inverGrid={false}
        buttons={[
          {
            text: "Sign Up For Free",
            link: "https://gp.guardspro.com/login",
            variant: "primary"
          },
          {
            text: "View Guard Web Portal",
            link: "/guard-web-portal",
            variant: "secondary"
          }
        ]}
      />
      <CMSSection
        tag="Client Web Portal"
        heading="Deliver Transparency, Real-Time Updates, And Client Satisfaction"
        paragraphs={["Strengthen client relationships by offering secure, real-time visibility into their site’s operations through the GuardsPro Client Web Portal. Clients can access reports, schedules, tracking data, and more — helping them stay informed and confident in your services."]}
        videoSrc={'/videos/CWP-Client-Satisfaction.mp4'}
        videoSrc1={'/videos/CWP-Client-Satisfaction.mov'}
        link="/client-portal"
        linkText="Client Web Portal"
        inverGrid={true}
        buttons={[
          {
            text: "Sign Up For Free",
            link: "https://cp.guardspro.com/login",
            variant: "primary"
          },
          {
            text: "View Client Web Portal",
            link: "/client-portal",
            variant: "secondary"
          }
        ]}
      />
      <MobileApps />
      <Industries />
      <ClientsTestimonials />
      <Benefits />
      <CaseStudies />
      <FreeTrial />
    </>
  );
};

export default Home;