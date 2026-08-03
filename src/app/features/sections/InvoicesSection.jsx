"use client"
import React from 'react'
import AccordionVideoSection from '../AccordionVideoSection'
import Estimates from '../../../assets/images/Estimates.svg'
import Invoices from '../../../assets/images/Invoicing Solutions.svg'
import Items from '../../../assets/images/Items.svg'

const InvoicesSection = () => {
  const items = [
    { icon: Estimates, title: 'Estimates', desc: 'Provide clients with professional cost estimates and convert them into invoices seamlessly.', videoPath: '/videos/estimate.webm' },
    { icon: Invoices, title: 'Invoices', desc: 'Generate precise invoices directly from timesheets for multiple services and bill them to your client and their various post sites.', videoPath: '/videos/invoices.webm' },
    { icon: Items, title: 'Items', desc: 'Effortlessly add multiple items with descriptions, prices, and taxes in GuardsPro Invoicer for comprehensive estimates and invoices.', videoPath: '/videos/items.webm' }
  ]
  return (
    <AccordionVideoSection
      title={`Simplify Billing With GuardsPro Invoicing Software`}
      description={`Create and manage invoices in a few clicks. Convert estimates into invoices, share digitally, and track payments for a frictionless billing experience.`}
      items={items}
      listOnLeft={true}
      containerBgClass={'bg-[#FAFAFA]'}/>
  )
}

export default InvoicesSection


