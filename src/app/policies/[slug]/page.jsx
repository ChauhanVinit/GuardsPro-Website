import React from 'react'
import { notFound } from 'next/navigation'
import PolicyTemplate from '../PolicyTemplate'
import dataMap from '../data/map'
import policySlugs from '../data/slugs'

export function generateStaticParams() {
    return policySlugs.map((slug) => ({ slug }))
}

export default function PolicyPage({ params }) {
    const { slug } = params
    if (!policySlugs.includes(slug)) return notFound()
    return <PolicyTemplate data={dataMap[slug] || {}} currentSlug={slug} />
}
