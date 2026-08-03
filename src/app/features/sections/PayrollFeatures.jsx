"use client"
import React from 'react'
import FeatureSection from '../FeatureSection'
import RunPayroll from '../../../assets/images/Run Payroll.svg'
import PastPayrolls from '../../../assets/images/Past Payrolls.svg'
import OvertimeMultiplier from '../../../assets/images/Overtime Multiplier.svg'

const PayrollFeatures = () => {
  const cards = [
    { icon: RunPayroll, title: 'Run Payroll', desc: "Calculate pay with precision — regular, overtime, and time-off hours" },
    { icon: PastPayrolls, title: 'Past Payrolls', desc: "Review past payrolls for financial transparency" },
    { icon: OvertimeMultiplier, title: 'Overtime Multiplier', desc: 'Apply custom overtime multipliers for fair compensation' }
  ]
  return (
    <FeatureSection
      videoSrc="/videos/payroll-feature.webm"
      tag="Payroll Management"
      heading={`Run Accurate Payroll In Minutes`}
      description="Automate your payroll process with GuardsPro’s integrated system — compatible with ADP, QuickBooks, Gusto, and Paychex."
      buttonText="View All Features"
      buttonLink="/features"
      cards={cards}/>
  )
}

export default PayrollFeatures


