import React from 'react'
import { notFound } from 'next/navigation'
import MobileAppsTemplate from '../MobileAppsTemplate'
import dataMap from '../data/map'

export function generateStaticParams() {
  return Object.keys(dataMap || {}).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params

  const slug =
    typeof resolvedParams.slug === 'string'
      ? resolvedParams.slug
      : Array.isArray(resolvedParams.slug)
      ? resolvedParams.slug[0]
      : undefined

  const data = dataMap?.[slug]

  if (!data) {
    return {
      title: "GuardsPro",
      description: "Security guard management software",
    }
  }

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    keywords: data.keywords,
    abstract: data.abstract,
  }
}

export default async function MobileAppsBySlug({ params }) {
  const resolvedParams = await params

  const slug =
    typeof resolvedParams.slug === 'string'
      ? resolvedParams.slug
      : Array.isArray(resolvedParams.slug)
      ? resolvedParams.slug[0]
      : undefined

  if (!slug) return notFound()

  const data = dataMap?.[slug]
  if (!data) return notFound()

  return <MobileAppsTemplate data={data} />
}