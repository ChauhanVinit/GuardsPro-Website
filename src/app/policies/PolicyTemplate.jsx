"use client";
import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import PolicyNav from './components/PolicyNav'
import PolicyHeader from './components/PolicyHeader'
import PolicyIntro from './components/PolicyIntro'
import PolicySections from './components/PolicySections'
export default function PolicyTemplate({ data, currentSlug }) {
    const navItems = [
        { slug: 'terms', label: 'Terms of service', href: '/terms' },
        { slug: 'privacy-policy', label: 'Privacy policy', href: '/privacy-policy' },
        { slug: 'refund-policy', label: 'Refund policy', href: '/refund-policy' },
        { slug: 'cookies', label: 'Cookie policy', href: '/cookies' },
    ]

    const containerRef = useRef(null)
    const router = useRouter()

    const activeId = currentSlug === 'terms-and-conditions' ? 'terms' : currentSlug

    // 1) Restore previous horizontal scroll (from prior page) before paint
    useLayoutEffect(() => {
        const container = containerRef.current
        if (!container) return
        const prev = typeof window !== 'undefined' ? sessionStorage.getItem('policyTabsScrollLeft') : null
        if (prev) {
            container.scrollLeft = parseInt(prev, 10) || 0
            sessionStorage.removeItem('policyTabsScrollLeft')
        }
    }, [])

    // 2) Smoothly center the active tab after mount (from restored position)
    useEffect(() => {
        const container = containerRef.current
        if (!container) return
        const activeEl = container.querySelector(`[data-id="${activeId}"]`)
        if (!activeEl) return
        const target = activeEl.offsetLeft - (container.clientWidth / 2 - activeEl.clientWidth / 2)
        const maxScroll = container.scrollWidth - container.clientWidth
        const clamped = Math.max(0, Math.min(target, maxScroll))
        // Use rAF so layout is final, then smooth scroll
        requestAnimationFrame(() => {
            container.scrollTo({ left: clamped, behavior: 'smooth' })
        })
    }, [activeId])

    // Use clean URLs (no /policies prefix). In static export, these are served by `app/[slug]`.

    const handleNavClick = (e, href) => {
        e.preventDefault()
        const container = containerRef.current
        if (container) {
            sessionStorage.setItem('policyTabsScrollLeft', String(container.scrollLeft))
        }
        router.push(href, { scroll: false })
    }

    return (
        <>
            <section className="w-full pb-12 lg:pb-16 xl:pb-20 pt-24 lg:pt-32">
                <div className="w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-3 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 md:gap-12 gap-4">
                        <aside className="md:col-span-1 sticky top-16">
                            <PolicyNav navItems={navItems} activeId={activeId} onItemClick={handleNavClick} containerRef={containerRef}/>
                        </aside>
                        <main className="md:col-span-3">
                            <PolicyHeader updated={data?.updated} title={data?.title} />
                            <PolicyIntro intro={data?.intro} />
                            <PolicySections sections={data?.sections} />
                        </main>
                    </div>
                </div>
            </section>
        </>
    )
}


