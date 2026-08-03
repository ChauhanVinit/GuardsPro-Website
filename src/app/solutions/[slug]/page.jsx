import React from 'react'
import { notFound } from 'next/navigation'
import SolutionTemplate from '../SolutionTemplate'
import dataMap from '../data/map'
import { solutionSlugs } from '../data/slugs'

export function generateStaticParams() {
    return solutionSlugs.map((slug) => ({ slug }))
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

export default async function SolutionPage({ params }) {
    const resolvedParams = await params

    const slug =
        typeof resolvedParams.slug === 'string'
            ? resolvedParams.slug
            : Array.isArray(resolvedParams.slug)
            ? resolvedParams.slug[0]
            : undefined

    if (!slug) return notFound()

    const data = dataMap[slug]
    if (!data) return notFound()

    return <SolutionTemplate data={data} />
}


