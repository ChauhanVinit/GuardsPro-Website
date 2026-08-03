import React from 'react'
import { notFound } from 'next/navigation'
import SolutionTemplate from '../solutions/SolutionTemplate'
import solutionsDataMap from '../solutions/data/map'
import { solutionSlugs } from '../solutions/data/slugs'
import PolicyTemplate from '../policies/PolicyTemplate'
import policiesDataMap from '../policies/data/map'
import WebPortalTemplate from '../web-portal/WebPortalTemplate'
import webPortalDataMap from '../web-portal/data/map'
import MobileAppsTemplate from '../mobile-apps/MobileAppsTemplate'
import mobileAppsDataMap from '../mobile-apps/data/map'

const policyAliasToInternalSlug = {
  terms: 'terms-and-conditions',
  'privacy-policy': 'privacy-policy',
  'refund-policy': 'refund-policy',
  cookies: 'cookies',
}

export function generateStaticParams() {
  const policyAliases = Object.keys(policyAliasToInternalSlug)
  const webPortalSlugs = Object.keys(webPortalDataMap || {})
  const mobileAppSlugs = Object.keys(mobileAppsDataMap || {})

  const all = new Set([
    ...policyAliases,
    ...(solutionSlugs || []),
    ...webPortalSlugs,
    ...mobileAppSlugs,
  ])

  return Array.from(all).map((slug) => ({ slug }))
}

export default function RootSlugPage({ params }) {
  const { slug } = params

  const policyInternal = policyAliasToInternalSlug[slug]
  if (policyInternal) {
    const data = policiesDataMap[policyInternal] || {}
    return <PolicyTemplate data={data} currentSlug={policyInternal} />
  }

  const solutionData = solutionsDataMap[slug]
  if (solutionData) {
    return <SolutionTemplate data={solutionData} />
  }

  const webPortalData = webPortalDataMap[slug]
  if (webPortalData) {
    return <WebPortalTemplate data={webPortalData} />
  }

  const mobileAppData = mobileAppsDataMap[slug]
  if (mobileAppData) {
    return <MobileAppsTemplate data={mobileAppData} />
  }

  return notFound()
}


