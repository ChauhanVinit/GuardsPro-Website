'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import Header from './Header'

const HeaderClient = () => {
    const pathname = usePathname()
    const lightExactPaths = [
        '/',
        '/guard-tour-system/overview',
        '/guard-tour-system/reporting',
        '/guard-tour-system/tracker',
        '/guard-tour-system/timeclock',
        '/guard-tour-system/analytics',
        '/guard-tour-system/docSign',
        '/guard-tour-system/scheduler',
        '/guard-tour-system/messenger',
        '/guard-tour-system/parking',
        '/guard-tour-system/vehicle',
        '/guard-tour-system/dispatcher',
        '/guard-tour-system/payroll',
        '/guard-tour-system/visitor',
        '/guard-tour-system/invoicer',
        '/guard-tour-system/asset-management',
        '/guard-tour-system/branch-manager',
        '/guard-web-portal',
        '/guard-tour-mobile-app',
        '/corporate-security',
        '/security-firms',
        '/construction-security',
        '/government-offices',
        '/residential-communities-security',
        '/campus-security',
        '/healthcare-facilities',
        '/features',
        '/pricing',
        '/case-study',
        '/contact',
        '/case-studies',
        '/customer-success',
        '/guard-tour-system-benefits',
        '/about',
        '/product-info',
        '/add-on-modules',
        '/client-portal',
        '/faq',
        '/innovation',
        '/client-app',
        '/demo-request',
        '/terms',
        '/privacy-policy',
        '/gdpr-ready',
        '/dpa',
        '/refund-policy',
        '/subprocessor',
        '/cookies',
        '/integration',
        '/admin-mobile',
        '/case-study/guardex',
        '/case-study/metropolitanprotection',
        '/case-study/rockymountainsecurity',
        '/case-study/steadfast',
        '/case-study/mozsecurity',
        '/case-study/snowbirdsecurity',
        '/case-study/directprotective',
    ]
    const lightPrefixPaths = []
    const light = lightExactPaths.includes(pathname) || lightPrefixPaths.some(p => pathname.startsWith(p))
    return <Header light={light} />
}

export default HeaderClient


