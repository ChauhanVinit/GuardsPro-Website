export const metadata = {
  title: "FAQ | Security Guard Management Platform | GuardsPro",
  description: "Find answers to frequently asked questions about our security management platform.",
  keywords: [
    
  ],
  abstract: "Frequently asked questions about the software.",
};

import React from 'react'
import Hero from '../components/FAQ/Hero'
import FaqContent from '../components/FAQ/FaqContent'
import FreeTrial from '../components/HomeComponents/FreeTrial'

const FAQ = () => {
  return (
    <>
       <Hero/>
       <FaqContent/>
       <FreeTrial/>
    </>
  )
}

export default FAQ