import React from 'react'
import { notFound } from 'next/navigation'
import MobileAppsTemplate from '@/app/mobile-apps/MobileAppsTemplate'
import dataMap from '@/app/solutions/data/map'

export function generateStaticParams() {
  return Object.keys(dataMap || {}).map((slug) => ({ slug }))
}

export default function MobileAppsBySlug({ params }) {
  const { slug } = params
  const data = dataMap?.[slug]

  if (!data) return notFound()
 return <MobileAppsTemplate data={data} />
}