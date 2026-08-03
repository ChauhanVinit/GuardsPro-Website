import { notFound } from 'next/navigation'
import GuardsTourTemplate from '../GuardsTourTemplate'
import dataMap from '../data/map'
import { guardTourSlugs } from '../data/slugs'

export function generateStaticParams() {
    return guardTourSlugs.map((slug) => ({ slug }))
}

// ✅ FIXED: await params
export async function generateMetadata({ params }) {
    const resolvedParams = await params

    const slug =
        typeof resolvedParams.slug === 'string'
            ? resolvedParams.slug
            : Array.isArray(resolvedParams.slug)
                ? resolvedParams.slug[0]
                : undefined

    const data = dataMap[slug]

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

// ✅ FIXED: make component async + await params
export default async function GuardTourSolutionPage({ params }) {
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

    return <GuardsTourTemplate data={data} />
}